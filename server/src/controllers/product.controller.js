import Product from "../models/Product.js";
import Category from "../models/Category.js";
import Festival from "../models/Festival.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import streamifier from "streamifier";
import cloudinary from "../config/cloudinary.js";

/* -------------------------------------------------------------------------- */
/* CLOUDINARY UPLOAD                                                          */
/* -------------------------------------------------------------------------- */

const uploadToCloudinary = (
  buffer,
  {
    folder = "beyond-waste/products",
    resourceType = "image",
  } = {}
) => {
  return new Promise((resolve, reject) => {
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

        resolve(result);
      }
    );

    streamifier.createReadStream(buffer).pipe(uploadStream);
  });
};

/* -------------------------------------------------------------------------- */
/* GET CLOUDINARY RESOURCE TYPE                                               */
/* -------------------------------------------------------------------------- */

const getCloudinaryResourceType = (mimetype) => {
  if (!mimetype) return "raw";

  if (mimetype.startsWith("video/")) {
    return "video";
  }

  if (mimetype.startsWith("audio/")) {
    return "video";
  }

  if (mimetype.startsWith("image/")) {
    return "image";
  }

  return "raw";
};

/* -------------------------------------------------------------------------- */
/* GET DIGITAL FILE TYPE                                                      */
/* -------------------------------------------------------------------------- */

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
    /\.(mp4|webm|mov|avi|mkv)$/i.test(filename)
  ) {
    return "VIDEO";
  }

  if (
    mimetype.startsWith("audio/") ||
    /\.(mp3|wav|m4a|aac|ogg)$/i.test(filename)
  ) {
    return "AUDIO";
  }

  if (
    /\.(epub|mobi|azw|azw3)$/i.test(filename)
  ) {
    return "EBOOK";
  }

  if (
    /\.(zip|rar|7z)$/i.test(filename)
  ) {
    return "ZIP";
  }

  if (
    /\.(doc|docx|txt|rtf|odt)$/i.test(filename)
  ) {
    return "DOCUMENT";
  }

  return "OTHER";
};

/* -------------------------------------------------------------------------- */
/* PAYMENT OPTION VALIDATION                                                  */
/* -------------------------------------------------------------------------- */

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
      "Invalid payment option. Allowed values are PREPAID, COD, ADVANCE_25_COD"
    );
  }

  return normalized;
};

/* -------------------------------------------------------------------------- */
/* CREATE PRODUCT                                                             */
/* -------------------------------------------------------------------------- */

export const createProduct = async (req, res, next) => {
  try {
    const {
      name,
      productType,
      category,
      festival,
      shortDescription,
      description,
      price,
      discountPrice,
      stock,
      sku,
      featured,
      status,
      paymentOption,
    } = req.body;

    /* ---------------------------------------------------------------------- */
    /* PRODUCT TYPE                                                           */
    /* ---------------------------------------------------------------------- */

    const finalProductType =
      productType === "DIGITAL"
        ? "DIGITAL"
        : "PHYSICAL";

    /* ---------------------------------------------------------------------- */
    /* PAYMENT OPTION                                                         */
    /* ---------------------------------------------------------------------- */

    const finalPaymentOption =
      normalizePaymentOption(paymentOption);

    /* ---------------------------------------------------------------------- */
    /* CATEGORY                                                               */
    /* ---------------------------------------------------------------------- */

    const categoryExists =
      await Category.findById(category);

    if (!categoryExists) {
      throw new ApiError(
        404,
        "Category not found"
      );
    }

    /* ---------------------------------------------------------------------- */
    /* FESTIVAL                                                               */
    /* ---------------------------------------------------------------------- */

    if (festival) {
      const festivalExists =
        await Festival.findById(festival);

      if (!festivalExists) {
        throw new ApiError(
          404,
          "Festival not found"
        );
      }
    }

    /* ---------------------------------------------------------------------- */
    /* DUPLICATE NAME                                                         */
    /* ---------------------------------------------------------------------- */

    const productExists =
      await Product.findOne({ name });

    if (productExists) {
      throw new ApiError(
        400,
        "Product already exists"
      );
    }

    /* ---------------------------------------------------------------------- */
    /* DUPLICATE SKU                                                          */
    /* ---------------------------------------------------------------------- */

    if (sku) {
      const skuExists =
        await Product.findOne({ sku });

      if (skuExists) {
        throw new ApiError(
          400,
          "SKU already exists"
        );
      }
    }

    /* ---------------------------------------------------------------------- */
    /* FILES                                                                  */
    /* ---------------------------------------------------------------------- */

    const images = [];

    let digitalProduct = {
      fileType: "OTHER",
      fileUrl: "",
      public_id: "",
      fileName: "",
      fileSize: 0,
      duration: 0,
    };

    /*
     * Expected multipart fields:
     *
     * images       -> product images
     * digitalFile  -> digital product file
     */

    const imageFiles =
      req.files?.images || [];

    const digitalFiles =
      req.files?.digitalFile || [];

    /* ---------------------------------------------------------------------- */
    /* IMAGE UPLOADS                                                          */
    /* ---------------------------------------------------------------------- */

    for (const file of imageFiles) {
      const result =
        await uploadToCloudinary(
          file.buffer,
          {
            folder:
              "beyond-waste/products/images",
            resourceType: "image",
          }
        );

      images.push({
        url: result.secure_url,
        public_id: result.public_id,
      });
    }

    /* ---------------------------------------------------------------------- */
    /* DIGITAL FILE                                                           */
    /* ---------------------------------------------------------------------- */

    if (finalProductType === "DIGITAL") {
      if (!digitalFiles.length) {
        throw new ApiError(
          400,
          "Digital file is required for digital products"
        );
      }

      const file = digitalFiles[0];

      const resourceType =
        getCloudinaryResourceType(
          file.mimetype
        );

      const result =
        await uploadToCloudinary(
          file.buffer,
          {
            folder:
              "beyond-waste/products/digital",
            resourceType,
          }
        );

      digitalProduct = {
        fileType:
          getDigitalFileType(file),

        fileUrl:
          result.secure_url,

        public_id:
          result.public_id,

        fileName:
          file.originalname,

        fileSize:
          file.size || 0,

        duration:
          result.duration || 0,
      };
    }

    /* ---------------------------------------------------------------------- */
    /* PHYSICAL PRODUCT STOCK                                                 */
    /* ---------------------------------------------------------------------- */

    const finalStock =
      finalProductType === "DIGITAL"
        ? 0
        : Number(stock) || 0;

    /* ---------------------------------------------------------------------- */
    /* CREATE PRODUCT                                                         */
    /* ---------------------------------------------------------------------- */

    const product =
      await Product.create({
        name,

        productType:
          finalProductType,

        category,

        festival:
          festival || null,

        shortDescription,

        description,

        images,

        digitalProduct:
          finalProductType === "DIGITAL"
            ? digitalProduct
            : undefined,

        price:
          Number(price) || 0,

        discountPrice:
          Number(discountPrice) || 0,

        stock:
          finalStock,

        sku:
          sku || undefined,

        featured:
          featured === "true" ||
          featured === true,

        status:
          status || "ACTIVE",

        paymentOption:
          finalPaymentOption,
      });

    return res.status(201).json(
      new ApiResponse(
        201,
        "Product created successfully",
        product
      )
    );
  } catch (error) {
    console.error(
      "CREATE PRODUCT ERROR:",
      error
    );

    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/* GET PRODUCTS                                                               */
/* -------------------------------------------------------------------------- */

export const getProducts = async (
  req,
  res,
  next
) => {
  try {
    const {
      page = 1,
      limit = 12,
      search,
      category,
      festival,
      featured,
      status,
      productType,
      paymentOption,
    } = req.query;

    const filter = {};

    /* ---------------------------------------------------------------------- */
    /* STATUS                                                                 */
    /* ---------------------------------------------------------------------- */

    if (status) {
      filter.status = status;
    } else {
      filter.status = "ACTIVE";
    }

    /* ---------------------------------------------------------------------- */
    /* PRODUCT TYPE                                                           */
    /* ---------------------------------------------------------------------- */

    if (productType) {
      filter.productType = productType;
    }

    /* ---------------------------------------------------------------------- */
    /* PAYMENT OPTION                                                         */
    /* ---------------------------------------------------------------------- */

    if (paymentOption) {
      filter.paymentOption =
        normalizePaymentOption(paymentOption);
    }

    /* ---------------------------------------------------------------------- */
    /* SEARCH                                                                 */
    /* ---------------------------------------------------------------------- */

    if (search) {
      filter.name = {
        $regex: search,
        $options: "i",
      };
    }

    /* ---------------------------------------------------------------------- */
    /* CATEGORY                                                               */
    /* ---------------------------------------------------------------------- */

    if (category) {
      let categoryId = category;

      const categoryDoc =
        await Category.findOne({
          slug: category,
        });

      if (categoryDoc) {
        categoryId =
          categoryDoc._id;
      }

      filter.category = categoryId;
    }

    /* ---------------------------------------------------------------------- */
    /* FESTIVAL                                                               */
    /* ---------------------------------------------------------------------- */

    if (festival) {
      let festivalId = festival;

      const festivalDoc =
        await Festival.findOne({
          slug: festival,
        });

      if (festivalDoc) {
        festivalId =
          festivalDoc._id;
      }

      filter.festival = festivalId;
    }

    /* ---------------------------------------------------------------------- */
    /* FEATURED                                                               */
    /* ---------------------------------------------------------------------- */

    if (featured !== undefined) {
      filter.featured =
        featured === "true";
    }

    /* ---------------------------------------------------------------------- */
    /* QUERY                                                                  */
    /* ---------------------------------------------------------------------- */

    const total =
      await Product.countDocuments(
        filter
      );

    const products =
      await Product.find(filter)
        .populate(
          "category",
          "name slug"
        )
        .populate(
          "festival",
          "name slug"
        )
        .sort({
          createdAt: -1,
        })
        .skip(
          (Number(page) - 1) *
            Number(limit)
        )
        .limit(
          Number(limit)
        );

    return res.status(200).json(
      new ApiResponse(
        200,
        "Products fetched successfully",
        {
          products,
          total,
          page: Number(page),
          pages: Math.ceil(
            total / Number(limit)
          ),
        }
      )
    );
  } catch (error) {
    console.error(
      "GET PRODUCTS ERROR:",
      error
    );

    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/* GET PRODUCT BY SLUG — PUBLIC                                              */
/* -------------------------------------------------------------------------- */

export const getProduct = async (
  req,
  res,
  next
) => {
  try {
    const product =
      await Product.findOne({
        slug: req.params.slug,
      })
        .populate(
          "category",
          "name slug"
        )
        .populate(
          "festival",
          "name slug"
        );

    if (!product) {
      throw new ApiError(
        404,
        "Product not found"
      );
    }

    return res.status(200).json(
      new ApiResponse(
        200,
        "Product fetched successfully",
        product
      )
    );
  } catch (error) {
    console.error(
      "GET PRODUCT ERROR:",
      error
    );

    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/* GET PRODUCT BY ID — ADMIN                                                  */
/* -------------------------------------------------------------------------- */

export const getAdminProduct = async (
  req,
  res,
  next
) => {
  try {
    const product =
      await Product.findById(
        req.params.id
      )
        .populate(
          "category",
          "name slug"
        )
        .populate(
          "festival",
          "name slug"
        );

    if (!product) {
      throw new ApiError(
        404,
        "Product not found"
      );
    }

    return res.status(200).json(
      new ApiResponse(
        200,
        "Product fetched successfully",
        product
      )
    );
  } catch (error) {
    console.error(
      "GET ADMIN PRODUCT ERROR:",
      error
    );

    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/* UPDATE PRODUCT BY ID — ADMIN                                              */
/* -------------------------------------------------------------------------- */

export const updateProduct = async (
  req,
  res,
  next
) => {
  try {
    const product =
      await Product.findById(
        req.params.id
      );

    if (!product) {
      throw new ApiError(
        404,
        "Product not found"
      );
    }

    const {
      name,
      productType,
      category,
      festival,
      shortDescription,
      description,
      price,
      discountPrice,
      stock,
      sku,
      featured,
      status,
      paymentOption,
    } = req.body;

    /* ---------------------------------------------------------------------- */
    /* PRODUCT TYPE                                                           */
    /* ---------------------------------------------------------------------- */

    if (productType) {
      product.productType =
        productType;
    }

    /* ---------------------------------------------------------------------- */
    /* PAYMENT OPTION                                                         */
    /* ---------------------------------------------------------------------- */

    if (paymentOption !== undefined) {
      product.paymentOption =
        normalizePaymentOption(
          paymentOption
        );
    }

    /* ---------------------------------------------------------------------- */
    /* CATEGORY                                                               */
    /* ---------------------------------------------------------------------- */

    if (category) {
      const categoryExists =
        await Category.findById(
          category
        );

      if (!categoryExists) {
        throw new ApiError(
          404,
          "Category not found"
        );
      }

      product.category =
        category;
    }

    /* ---------------------------------------------------------------------- */
    /* FESTIVAL                                                               */
    /* ---------------------------------------------------------------------- */

    if (
      festival &&
      festival !== "null"
    ) {
      const festivalExists =
        await Festival.findById(
          festival
        );

      if (!festivalExists) {
        throw new ApiError(
          404,
          "Festival not found"
        );
      }

      product.festival =
        festival;
    }

    if (
      festival === "" ||
      festival === "null"
    ) {
      product.festival = null;
    }

    /* ---------------------------------------------------------------------- */
    /* SKU                                                                    */
    /* ---------------------------------------------------------------------- */

    if (
      sku &&
      sku !== product.sku
    ) {
      const skuExists =
        await Product.findOne({
          sku,
          _id: {
            $ne: product._id,
          },
        });

      if (skuExists) {
        throw new ApiError(
          400,
          "SKU already exists"
        );
      }

      product.sku = sku;
    }

    /* ---------------------------------------------------------------------- */
    /* BASIC FIELDS                                                           */
    /* ---------------------------------------------------------------------- */

    if (name !== undefined) {
      product.name = name;
    }

    if (
      shortDescription !==
      undefined
    ) {
      product.shortDescription =
        shortDescription;
    }

    if (
      description !== undefined
    ) {
      product.description =
        description;
    }

    if (price !== undefined) {
      product.price =
        Number(price);
    }

    if (
      discountPrice !==
      undefined
    ) {
      product.discountPrice =
        Number(discountPrice);
    }

    /* ---------------------------------------------------------------------- */
    /* STOCK                                                                  */
    /* ---------------------------------------------------------------------- */

    if (stock !== undefined) {
      product.stock =
        product.productType ===
        "DIGITAL"
          ? 0
          : Number(stock);
    }

    /* Ensure digital products always have zero stock */
    if (
      product.productType ===
      "DIGITAL"
    ) {
      product.stock = 0;
    }

    /* ---------------------------------------------------------------------- */
    /* FEATURED                                                               */
    /* ---------------------------------------------------------------------- */

    if (
      featured !== undefined
    ) {
      product.featured =
        featured === "true" ||
        featured === true;
    }

    /* ---------------------------------------------------------------------- */
    /* STATUS                                                                 */
    /* ---------------------------------------------------------------------- */

    if (status) {
      product.status =
        status;
    }

    /* ---------------------------------------------------------------------- */
    /* FILES                                                                  */
    /* ---------------------------------------------------------------------- */

    const imageFiles =
      req.files?.images || [];

    const digitalFiles =
      req.files?.digitalFile || [];

    /* ---------------------------------------------------------------------- */
    /* UPDATE IMAGES                                                          */
    /* ---------------------------------------------------------------------- */

    if (imageFiles.length > 0) {
      const images = [];

      for (const file of imageFiles) {
        const result =
          await uploadToCloudinary(
            file.buffer,
            {
              folder:
                "beyond-waste/products/images",
              resourceType:
                "image",
            }
          );

        images.push({
          url:
            result.secure_url,

          public_id:
            result.public_id,
        });
      }

      product.images =
        images;
    }

    /* ---------------------------------------------------------------------- */
    /* UPDATE DIGITAL FILE                                                   */
    /* ---------------------------------------------------------------------- */

    if (
      product.productType ===
        "DIGITAL" &&
      digitalFiles.length > 0
    ) {
      const file =
        digitalFiles[0];

      const resourceType =
        getCloudinaryResourceType(
          file.mimetype
        );

      const result =
        await uploadToCloudinary(
          file.buffer,
          {
            folder:
              "beyond-waste/products/digital",
            resourceType,
          }
        );

      product.digitalProduct = {
        fileType:
          getDigitalFileType(file),

        fileUrl:
          result.secure_url,

        public_id:
          result.public_id,

        fileName:
          file.originalname,

        fileSize:
          file.size || 0,

        duration:
          result.duration || 0,
      };
    }

    /* ---------------------------------------------------------------------- */
    /* REQUIRE DIGITAL FILE WHEN SWITCHING TO DIGITAL                        */
    /* ---------------------------------------------------------------------- */

    if (
      product.productType ===
        "DIGITAL" &&
      !product.digitalProduct?.fileUrl &&
      digitalFiles.length === 0
    ) {
      throw new ApiError(
        400,
        "Digital file is required for digital products"
      );
    }

    /* ---------------------------------------------------------------------- */
    /* CLEAR DIGITAL DATA FOR PHYSICAL PRODUCT                                */
    /* ---------------------------------------------------------------------- */

    if (
      product.productType ===
      "PHYSICAL"
    ) {
      product.digitalProduct = {
        fileType: "OTHER",
        fileUrl: "",
        public_id: "",
        fileName: "",
        fileSize: 0,
        duration: 0,
      };
    }

    /* ---------------------------------------------------------------------- */
    /* SAVE                                                                   */
    /* ---------------------------------------------------------------------- */

    await product.save();

    const updatedProduct =
      await Product.findById(
        product._id
      )
        .populate(
          "category",
          "name slug"
        )
        .populate(
          "festival",
          "name slug"
        );

    return res.status(200).json(
      new ApiResponse(
        200,
        "Product updated successfully",
        updatedProduct
      )
    );
  } catch (error) {
    console.error(
      "UPDATE PRODUCT ERROR:",
      error
    );

    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/* DELETE PRODUCT BY ID — ADMIN                                              */
/* -------------------------------------------------------------------------- */

export const deleteProduct = async (
  req,
  res,
  next
) => {
  try {
    const product =
      await Product.findById(
        req.params.id
      );

    if (!product) {
      throw new ApiError(
        404,
        "Product not found"
      );
    }

    /* Soft delete */

    product.status = "DRAFT";

    await product.save();

    return res.status(200).json(
      new ApiResponse(
        200,
        "Product deleted successfully"
      )
    );
  } catch (error) {
    console.error(
      "DELETE PRODUCT ERROR:",
      error
    );

    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/* FEATURED PRODUCTS                                                         */
/* -------------------------------------------------------------------------- */

export const getFeaturedProducts =
  async (req, res, next) => {
    try {
      const products =
        await Product.find({
          featured: true,
          status: "ACTIVE",
        })
          .populate(
            "category",
            "name slug"
          )
          .limit(8);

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

/* -------------------------------------------------------------------------- */
/* PRODUCTS BY CATEGORY                                                      */
/* -------------------------------------------------------------------------- */

export const getProductsByCategory =
  async (req, res, next) => {
    try {
      const category =
        await Category.findOne({
          slug:
            req.params.categoryId,
        });

      if (!category) {
        throw new ApiError(
          404,
          "Category not found"
        );
      }

      const products =
        await Product.find({
          category:
            category._id,
          status: "ACTIVE",
        }).populate(
          "category",
          "name slug"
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

/* -------------------------------------------------------------------------- */
/* PRODUCTS BY FESTIVAL                                                      */
/* -------------------------------------------------------------------------- */

export const getProductsByFestival =
  async (req, res, next) => {
    try {
      const festival =
        await Festival.findOne({
          slug:
            req.params.festivalId,
        });

      if (!festival) {
        throw new ApiError(
          404,
          "Festival not found"
        );
      }

      const products =
        await Product.find({
          festival:
            festival._id,
          status: "ACTIVE",
        })
          .populate(
            "category",
            "name slug"
          )
          .populate(
            "festival",
            "name slug"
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
