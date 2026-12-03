
import mongoose from "mongoose";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import Category from "../models/Category.js";
import Brand from "../models/Brand.js";
import Festival from "../models/Festival.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import streamifier from "streamifier";
import cloudinary from "../config/cloudinary.js";

/* ============================================================
   CATEGORY HELPERS
============================================================ */

const parseCategoryIds = (categories, category) => {
  let value = categories ?? category;

  if (value === undefined || value === null || value === "") {
    return [];
  }

  if (typeof value === "string") {
    const trimmed = value.trim();

    if (!trimmed) return [];

    if (trimmed.startsWith("[")) {
      try {
        value = JSON.parse(trimmed);
      } catch {
        throw new ApiError(
          400,
          "Invalid categories format. Send an array of category IDs."
        );
      }
    } else {
      value = [trimmed];
    }
  }

  if (!Array.isArray(value)) {
    value = [value];
  }

  const ids = [
    ...new Set(
      value
        .filter((item) => item !== null && item !== undefined)
        .map((item) => String(item).trim())
        .filter(Boolean)
    ),
  ];

  for (const id of ids) {
    if (!mongoose.isValidObjectId(id)) {
      throw new ApiError(400, `Invalid category ID: ${id}`);
    }
  }

  return ids;
};

const validateCategoryIds = async (ids) => {
  if (!ids.length) {
    throw new ApiError(400, "Please select at least one category.");
  }

  const categories = await Category.find({
    _id: { $in: ids },
  }).select("_id");

  if (categories.length !== ids.length) {
    throw new ApiError(
      404,
      "One or more selected categories were not found."
    );
  }

  return categories.map((item) => item._id);
};

const setProductCategories = (product, categoryIds) => {
  product.categories = categoryIds;
  product.category = categoryIds[0] ?? null;
};

const populateProduct = (query) =>
  query
    .populate("categories", "name slug")
    .populate("category", "name slug")
    .populate("brand", "name slug logo image")
    .populate("festival", "name slug");

/* ============================================================
   CLOUDINARY UPLOAD
============================================================ */

const uploadToCloudinary = (
  buffer,
  {
    folder = "beyond-waste/products",
    resourceType = "image",
  } = {}
) =>
  new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: resourceType,
      },
      (error, result) => {
        if (error) {
          console.error("Cloudinary Upload Error:", error);
          return reject(error);
        }

        if (!result) {
          return reject(
            new Error("Cloudinary returned no upload result.")
          );
        }

        resolve(result);
      }
    );

    streamifier.createReadStream(buffer).pipe(uploadStream);
  });

const getCloudinaryResourceType = (mimetype = "") => {
  const type = mimetype.toLowerCase();

  if (type.startsWith("video/")) return "video";
  if (type.startsWith("audio/")) return "video";
  if (type.startsWith("image/")) return "image";

  return "raw";
};

/* ============================================================
   DIGITAL FILE TYPE
============================================================ */

const getDigitalFileType = (file) => {
  if (!file) return "OTHER";

  const mimetype = file.mimetype?.toLowerCase() || "";
  const filename = file.originalname?.toLowerCase() || "";

  if (
    mimetype === "application/pdf" ||
    filename.endsWith(".pdf")
  ) {
    return "PDF";
  }

  if (
    mimetype.startsWith("video/") ||
    /\.(mp4|webm|mov|avi|mkv|m4v)$/i.test(filename)
  ) {
    return "VIDEO";
  }

  if (
    mimetype.startsWith("audio/") ||
    /\.(mp3|wav|m4a|aac|ogg|flac)$/i.test(filename)
  ) {
    return "AUDIO";
  }

  if (/\.(epub|mobi|azw|azw3)$/i.test(filename)) {
    return "EBOOK";
  }

  if (/\.(zip|rar|7z)$/i.test(filename)) {
    return "ZIP";
  }

  if (/\.(doc|docx|txt|rtf|odt)$/i.test(filename)) {
    return "DOCUMENT";
  }

  return "OTHER";
};

/* ============================================================
   PAYMENT OPTION VALIDATION
============================================================ */

const PAYMENT_OPTIONS = [
  "PREPAID",
  "COD",
  "ADVANCE_25_COD",
];

const normalizePaymentOption = (value) => {
  if (!value) return "PREPAID";

  const normalized = String(value).trim().toUpperCase();

  if (!PAYMENT_OPTIONS.includes(normalized)) {
    throw new ApiError(
      400,
      "Invalid payment option. Allowed values are PREPAID, COD, ADVANCE_25_COD."
    );
  }

  return normalized;
};

const parseNonNegativeMetric = (value, label) => {
  if (value === undefined || value === null || value === "") {
    return 0;
  }

  const parsed = Number(value);

  if (!Number.isFinite(parsed) || parsed < 0) {
    throw new ApiError(400, `Invalid ${label}.`);
  }

  return parsed;
};

/* ============================================================
   CREATE PRODUCT — ADMIN
============================================================ */

export const createProduct = async (req, res, next) => {
  try {
    const {
      name,
      productType,
      category,
      categories,
      brand,
      festival,
      shortDescription,
      description,
      youtubeVideoUrl,
      price,
      discountPrice,
      stock,
      weight,
      height,
      length,
      breadth,
      sku,
      featured,
      status,
      paymentOption,
    } = req.body;

    if (!name?.trim()) {
      throw new ApiError(400, "Product name is required.");
    }

    const finalProductType =
      String(productType || "PHYSICAL").toUpperCase() === "DIGITAL"
        ? "DIGITAL"
        : "PHYSICAL";

    const finalPaymentOption =
      normalizePaymentOption(paymentOption);

    if (
      finalProductType === "DIGITAL" &&
      finalPaymentOption !== "PREPAID"
    ) {
      throw new ApiError(
        400,
        "Digital products must use PREPAID payment."
      );
    }

    const categoryIds = parseCategoryIds(categories, category);
    const validatedCategoryIds =
      await validateCategoryIds(categoryIds);

    if (festival && festival !== "null") {
      const festivalExists = await Festival.findById(festival);

      if (!festivalExists) {
        throw new ApiError(404, "Festival not found.");
      }
    }

    if (brand && brand !== "null") {
      if (!mongoose.isValidObjectId(brand)) {
        throw new ApiError(400, "Invalid brand ID.");
      }

      const brandExists = await Brand.findById(brand);

      if (!brandExists) {
        throw new ApiError(404, "Brand not found.");
      }
    }

    const productExists = await Product.findOne({
      name: name.trim(),
    });

    if (productExists) {
      throw new ApiError(400, "Product already exists.");
    }

    if (sku?.trim()) {
      const skuExists = await Product.findOne({
        sku: sku.trim(),
      });

      if (skuExists) {
        throw new ApiError(400, "SKU already exists.");
      }
    }

    const images = [];

    let digitalProduct = {
      fileType: "OTHER",
      fileUrl: "",
      public_id: "",
      fileName: "",
      fileSize: 0,
      duration: 0,
    };

    const imageFiles = req.files?.images || [];
    const digitalFiles = req.files?.digitalFile || [];

    /* IMAGE UPLOADS */

    for (const file of imageFiles) {
      const result = await uploadToCloudinary(file.buffer, {
        folder: "beyond-waste/products/images",
        resourceType: "image",
      });

      images.push({
        url: result.secure_url,
        public_id: result.public_id,
      });
    }

    /* DIGITAL FILE UPLOAD */

    if (finalProductType === "DIGITAL") {
      if (!digitalFiles.length) {
        throw new ApiError(
          400,
          "Digital file is required for digital products."
        );
      }

      const file = digitalFiles[0];
      const resourceType = getCloudinaryResourceType(file.mimetype);

      const result = await uploadToCloudinary(file.buffer, {
        folder: "beyond-waste/products/digital",
        resourceType,
      });

      digitalProduct = {
        fileType: getDigitalFileType(file),
        fileUrl: result.secure_url,
        public_id: result.public_id,
        fileName: file.originalname,
        fileSize: file.size || 0,
        duration: result.duration || 0,
      };
    }

    const finalStock =
      finalProductType === "DIGITAL"
        ? 0
        : Math.max(0, Number(stock) || 0);

    const productData = {
      name: name.trim(),
      productType: finalProductType,

      categories: validatedCategoryIds,
      category: validatedCategoryIds[0],

      festival:
        festival && festival !== "null"
          ? festival
          : null,

      brand:
        brand && brand !== "null"
          ? brand
          : null,

      shortDescription,
      description,

      // YouTube product video URL
      youtubeVideoUrl: String(
        youtubeVideoUrl || ""
      ).trim(),

      images,

      digitalProduct:
        finalProductType === "DIGITAL"
          ? digitalProduct
          : undefined,

      price: Number(price) || 0,
      discountPrice: Number(discountPrice) || 0,
      stock: finalStock,
      weight:
        finalProductType === "DIGITAL"
          ? 0
          : parseNonNegativeMetric(weight, "product weight"),
      height:
        finalProductType === "DIGITAL"
          ? 0
          : parseNonNegativeMetric(height, "product height"),
      length:
        finalProductType === "DIGITAL"
          ? 0
          : parseNonNegativeMetric(length, "product length"),
      breadth:
        finalProductType === "DIGITAL"
          ? 0
          : parseNonNegativeMetric(breadth, "product breadth"),
      sku: sku?.trim() || undefined,

      featured: featured === "true" || featured === true,
      status: status || "ACTIVE",
      paymentOption: finalPaymentOption,
    };

    const product = await Product.create(productData);

    const populatedProduct = await populateProduct(
      Product.findById(product._id)
    );

    return res.status(201).json(
      new ApiResponse(
        201,
        "Product created successfully",
        populatedProduct
      )
    );
  } catch (error) {
    console.error("CREATE PRODUCT ERROR:", error);
    next(error);
  }
};

/* ============================================================
   GET PRODUCTS — PUBLIC / ADMIN
============================================================ */

export const getProducts = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 12,
      search,
      category,
      brand,
      festival,
      featured,
      status,
      productType,
      paymentOption,
      sortBy = "newest",
    } = req.query;

    const currentPage = Math.max(1, Number(page) || 1);
    const pageSize = Math.max(1, Math.min(100, Number(limit) || 12));

    const filter = {};
    filter.status = status || "ACTIVE";

    if (productType) {
      filter.productType = String(productType).toUpperCase();
    }

    if (paymentOption) {
      filter.paymentOption = normalizePaymentOption(paymentOption);
    }

    if (search) {
      const escapedSearch = String(search).replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.name = {
        $regex: escapedSearch,
        $options: "i",
      };
    }

    if (category) {
      let categoryId = String(category);

      const categoryDoc = await Category.findOne({
        slug: categoryId,
      }).select("_id");

      if (categoryDoc) {
        categoryId = String(categoryDoc._id);
      }

      if (!mongoose.isValidObjectId(categoryId)) {
        throw new ApiError(404, "Category not found.");
      }

      const categoryObjectId =
        new mongoose.Types.ObjectId(categoryId);

      filter.$or = [
        { categories: categoryObjectId },
        { category: categoryObjectId },
      ];
    }

    if (festival) {
      let festivalId = String(festival);

      const festivalDoc = await Festival.findOne({
        slug: festivalId,
      }).select("_id");

      if (festivalDoc) {
        festivalId = String(festivalDoc._id);
      }

      if (!mongoose.isValidObjectId(festivalId)) {
        throw new ApiError(404, "Festival not found.");
      }

      filter.festival = new mongoose.Types.ObjectId(festivalId);
    }

    if (brand) {
      let brandId = String(brand);

      const brandDoc = await Brand.findOne({
        slug: brandId,
      }).select("_id");

      if (brandDoc) {
        brandId = String(brandDoc._id);
      }

      if (!mongoose.isValidObjectId(brandId)) {
        throw new ApiError(404, "Brand not found.");
      }

      filter.brand = new mongoose.Types.ObjectId(brandId);
    }

    if (featured !== undefined) {
      filter.featured = String(featured) === "true";
    }

    const total = await Product.countDocuments(filter);
    let products;

    if (String(sortBy) === "topSelling") {
      const qualifyingStatuses = [
        "CONFIRMED",
        "PROCESSING",
        "PACKED",
        "SHIPPED",
        "DELIVERED",
      ];

      products = await Product.aggregate([
        { $match: filter },
        {
          $lookup: {
            from: Order.collection.name,
            let: { productId: "$_id" },
            pipeline: [
              {
                $match: {
                  status: { $in: qualifyingStatuses },
                },
              },
              { $unwind: "$items" },
              {
                $match: {
                  $expr: {
                    $eq: ["$items.product", "$$productId"],
                  },
                },
              },
              {
                $group: {
                  _id: null,
                  totalSold: {
                    $sum: {
                      $ifNull: ["$items.quantity", 0],
                    },
                  },
                },
              },
            ],
            as: "salesData",
          },
        },
        {
          $addFields: {
            soldCount: {
              $ifNull: [
                { $arrayElemAt: ["$salesData.totalSold", 0] },
                0,
              ],
            },
          },
        },
        { $sort: { soldCount: -1, createdAt: -1 } },
        { $skip: (currentPage - 1) * pageSize },
        { $limit: pageSize },
        { $project: { salesData: 0 } },
      ]);

      await Product.populate(products, [
        { path: "categories", select: "name slug" },
        { path: "category", select: "name slug" },
        { path: "brand", select: "name slug logo image" },
        { path: "festival", select: "name slug" },
      ]);
    } else {
      const sortOptions = {
        newest: { createdAt: -1 },
        priceLowHigh: { price: 1 },
        priceHighLow: { price: -1 },
        nameAZ: { name: 1 },
      };

      products = await populateProduct(
        Product.find(filter)
          .sort(sortOptions[String(sortBy)] || sortOptions.newest)
          .skip((currentPage - 1) * pageSize)
          .limit(pageSize)
      );
    }

    return res.status(200).json(
      new ApiResponse(
        200,
        "Products fetched successfully",
        {
          products,
          total,
          page: currentPage,
          pages: Math.ceil(total / pageSize),
        }
      )
    );
  } catch (error) {
    console.error("GET PRODUCTS ERROR:", error);
    next(error);
  }
};

/* ============================================================
   GET PRODUCT BY SLUG — PUBLIC
============================================================ */

export const getProduct = async (req, res, next) => {
  try {
    const product = await populateProduct(
      Product.findOne({ slug: req.params.slug })
    );

    if (!product) {
      throw new ApiError(404, "Product not found.");
    }

    return res.status(200).json(
      new ApiResponse(
        200,
        "Product fetched successfully",
        product
      )
    );
  } catch (error) {
    console.error("GET PRODUCT ERROR:", error);
    next(error);
  }
};

/* ============================================================
   GET PRODUCT BY ID — ADMIN
============================================================ */

export const getAdminProduct = async (req, res, next) => {
  try {
    const product = await populateProduct(
      Product.findById(req.params.id)
    );

    if (!product) {
      throw new ApiError(404, "Product not found.");
    }

    return res.status(200).json(
      new ApiResponse(
        200,
        "Product fetched successfully",
        product
      )
    );
  } catch (error) {
    console.error("GET ADMIN PRODUCT ERROR:", error);
    next(error);
  }
};

/* ============================================================
   UPDATE PRODUCT BY ID — ADMIN
============================================================ */

export const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      throw new ApiError(404, "Product not found.");
    }

    const {
      name,
      productType,
      category,
      categories,
      brand,
      festival,
      shortDescription,
      description,
      youtubeVideoUrl,
      price,
      discountPrice,
      stock,
      weight,
      height,
      length,
      breadth,
      sku,
      featured,
      status,
      paymentOption,
    } = req.body;

    /* PRODUCT TYPE */

    if (productType !== undefined) {
      const normalizedType = String(productType).toUpperCase();

      if (!["PHYSICAL", "DIGITAL"].includes(normalizedType)) {
        throw new ApiError(
          400,
          "Product type must be PHYSICAL or DIGITAL."
        );
      }

      product.productType = normalizedType;
    }

    /* PAYMENT OPTION */

    if (paymentOption !== undefined) {
      product.paymentOption = normalizePaymentOption(paymentOption);
    }

    /* MULTIPLE CATEGORIES */

    if (categories !== undefined || category !== undefined) {
      const categoryIds = parseCategoryIds(categories, category);
      const validatedCategoryIds =
        await validateCategoryIds(categoryIds);

      setProductCategories(product, validatedCategoryIds);
    } else if (
      (!product.categories || product.categories.length === 0) &&
      product.category
    ) {
      product.categories = [product.category];
    }

    /* FESTIVAL */

    if (
      festival !== undefined &&
      festival !== "" &&
      festival !== "null"
    ) {
      const festivalExists = await Festival.findById(festival);

      if (!festivalExists) {
        throw new ApiError(404, "Festival not found.");
      }

      product.festival = festival;
    } else if (festival === "" || festival === "null") {
      product.festival = null;
    }

    /* BRAND */

    if (
      brand !== undefined &&
      brand !== "" &&
      brand !== "null"
    ) {
      if (!mongoose.isValidObjectId(brand)) {
        throw new ApiError(400, "Invalid brand ID.");
      }

      const brandExists = await Brand.findById(brand);

      if (!brandExists) {
        throw new ApiError(404, "Brand not found.");
      }

      product.brand = brand;
    } else if (brand === "" || brand === "null") {
      product.brand = null;
    }

    /* SKU */

    if (sku !== undefined) {
      const normalizedSku = String(sku).trim();

      if (normalizedSku && normalizedSku !== product.sku) {
        const skuExists = await Product.findOne({
          sku: normalizedSku,
          _id: { $ne: product._id },
        });

        if (skuExists) {
          throw new ApiError(400, "SKU already exists.");
        }

        product.sku = normalizedSku;
      } else if (!normalizedSku) {
        product.sku = undefined;
      }
    }

    /* BASIC FIELDS */

    if (name !== undefined) {
      if (!String(name).trim()) {
        throw new ApiError(
          400,
          "Product name cannot be empty."
        );
      }

      product.name = String(name).trim();
    }

    if (shortDescription !== undefined) {
      product.shortDescription = shortDescription;
    }

    if (description !== undefined) {
      product.description = description;
    }

    // Update or clear the YouTube video URL.
    if (youtubeVideoUrl !== undefined) {
      product.youtubeVideoUrl = String(
        youtubeVideoUrl || ""
      ).trim();
    }

    if (price !== undefined) {
      const parsedPrice = Number(price);

      if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
        throw new ApiError(400, "Invalid product price.");
      }

      product.price = parsedPrice;
    }

    if (discountPrice !== undefined) {
      const parsedDiscountPrice = Number(discountPrice);

      if (
        !Number.isFinite(parsedDiscountPrice) ||
        parsedDiscountPrice < 0
      ) {
        throw new ApiError(400, "Invalid discount price.");
      }

      product.discountPrice = parsedDiscountPrice;
    }

    /* STOCK */

    if (stock !== undefined) {
      const parsedStock = Number(stock);

      if (!Number.isFinite(parsedStock) || parsedStock < 0) {
        throw new ApiError(400, "Invalid product stock.");
      }

      product.stock =
        product.productType === "DIGITAL" ? 0 : parsedStock;
    }

    /* WEIGHT & DIMENSIONS (KG / METER) */

    if (weight !== undefined) {
      product.weight =
        product.productType === "DIGITAL"
          ? 0
          : parseNonNegativeMetric(weight, "product weight");
    }

    if (height !== undefined) {
      product.height =
        product.productType === "DIGITAL"
          ? 0
          : parseNonNegativeMetric(height, "product height");
    }

    if (length !== undefined) {
      product.length =
        product.productType === "DIGITAL"
          ? 0
          : parseNonNegativeMetric(length, "product length");
    }

    if (breadth !== undefined) {
      product.breadth =
        product.productType === "DIGITAL"
          ? 0
          : parseNonNegativeMetric(breadth, "product breadth");
    }

    if (product.productType === "DIGITAL") {
      product.stock = 0;
      product.weight = 0;
      product.height = 0;
      product.length = 0;
      product.breadth = 0;

      if (product.paymentOption !== "PREPAID") {
        throw new ApiError(
          400,
          "Digital products must use PREPAID payment."
        );
      }
    }

    /* FEATURED */

    if (featured !== undefined) {
      product.featured =
        featured === "true" || featured === true;
    }

    /* STATUS */

    if (status !== undefined && status !== "") {
      product.status = status;
    }

    /* FILES */

    const imageFiles = req.files?.images || [];
    const digitalFiles = req.files?.digitalFile || [];

    /* UPDATE IMAGES */

    if (imageFiles.length > 0) {
      const images = [];

      for (const file of imageFiles) {
        const result = await uploadToCloudinary(file.buffer, {
          folder: "beyond-waste/products/images",
          resourceType: "image",
        });

        images.push({
          url: result.secure_url,
          public_id: result.public_id,
        });
      }

      // Newly uploaded images replace the existing image array.
      product.images = images;
    }

    /* UPDATE DIGITAL FILE */

    if (
      product.productType === "DIGITAL" &&
      digitalFiles.length > 0
    ) {
      const file = digitalFiles[0];
      const resourceType = getCloudinaryResourceType(file.mimetype);

      const result = await uploadToCloudinary(file.buffer, {
        folder: "beyond-waste/products/digital",
        resourceType,
      });

      product.digitalProduct = {
        fileType: getDigitalFileType(file),
        fileUrl: result.secure_url,
        public_id: result.public_id,
        fileName: file.originalname,
        fileSize: file.size || 0,
        duration: result.duration || 0,
      };
    }

    /* REQUIRE DIGITAL FILE WHEN SWITCHING TO DIGITAL */

    if (
      product.productType === "DIGITAL" &&
      !product.digitalProduct?.fileUrl
    ) {
      throw new ApiError(
        400,
        "Digital file is required for digital products."
      );
    }

    /* CLEAR DIGITAL DATA FOR PHYSICAL PRODUCT */

    if (product.productType === "PHYSICAL") {
      product.digitalProduct = {
        fileType: "OTHER",
        fileUrl: "",
        public_id: "",
        fileName: "",
        fileSize: 0,
        duration: 0,
      };
    }

    /* SAVE */

    await product.save();

    const updatedProduct = await populateProduct(
      Product.findById(product._id)
    );

    return res.status(200).json(
      new ApiResponse(
        200,
        "Product updated successfully",
        updatedProduct
      )
    );
  } catch (error) {
    console.error("UPDATE PRODUCT ERROR:", error);
    next(error);
  }
};

/* ============================================================
   DELETE PRODUCT BY ID — ADMIN (SOFT DELETE)
============================================================ */

export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      throw new ApiError(404, "Product not found.");
    }

    product.status = "DRAFT";
    await product.save();

    return res.status(200).json(
      new ApiResponse(
        200,
        "Product deleted successfully"
      )
    );
  } catch (error) {
    console.error("DELETE PRODUCT ERROR:", error);
    next(error);
  }
};

/* ============================================================
   FEATURED PRODUCTS
============================================================ */

export const getFeaturedProducts = async (req, res, next) => {
  try {
    const products = await populateProduct(
      Product.find({
        featured: true,
        status: "ACTIVE",
      })
        .sort({ createdAt: -1 })
        .limit(8)
    );

    return res.status(200).json(
      new ApiResponse(
        200,
        "Featured products fetched successfully",
        products
      )
    );
  } catch (error) {
    next(error);
  }
};

/* ============================================================
   PRODUCTS BY CATEGORY
============================================================ */

export const getProductsByCategory = async (req, res, next) => {
  try {
    const category = await Category.findOne({
      slug: req.params.categoryId,
    });

    if (!category) {
      throw new ApiError(404, "Category not found.");
    }

    const products = await populateProduct(
      Product.find({
        status: "ACTIVE",
        $or: [
          { categories: category._id },
          { category: category._id },
        ],
      }).sort({ createdAt: -1 })
    );

    return res.status(200).json(
      new ApiResponse(
        200,
        "Category products fetched successfully",
        products
      )
    );
  } catch (error) {
    next(error);
  }
};

/* ============================================================
   PRODUCTS BY FESTIVAL SLUG
============================================================ */

export const getProductsByFestival = async (req, res, next) => {
  try {
    const festival = await Festival.findOne({
      slug: req.params.festivalId,
    });

    if (!festival) {
      throw new ApiError(404, "Festival not found.");
    }

    const products = await populateProduct(
      Product.find({
        festival: festival._id,
        status: "ACTIVE",
      }).sort({ createdAt: -1 })
    );

    return res.status(200).json(
      new ApiResponse(
        200,
        "Festival products fetched successfully",
        products
      )
    );
  } catch (error) {
    next(error);
  }
};

/* ============================================================
   PRODUCTS BY BRAND SLUG OR ID
============================================================ */

export const getProductsByBrand = async (req, res, next) => {
  try {
    const { brandId } = req.params;

    const brand = mongoose.isValidObjectId(brandId)
      ? await Brand.findById(brandId)
      : await Brand.findOne({ slug: brandId });

    if (!brand) {
      throw new ApiError(404, "Brand not found.");
    }

    const products = await populateProduct(
      Product.find({
        brand: brand._id,
        status: "ACTIVE",
      }).sort({ createdAt: -1 })
    );

    return res.status(200).json(
      new ApiResponse(
        200,
        "Brand products fetched successfully",
        products
      )
    );
  } catch (error) {
    next(error);
  }
};
