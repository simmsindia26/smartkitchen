import Product from "../models/Product.js";
import Category from "../models/Category.js";
import Festival from "../models/Festival.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import streamifier from "streamifier";
import cloudinary from "../config/cloudinary.js";

/* -------------------------------------------------------------------------- */
/*                               CREATE PRODUCT                               */
/* -------------------------------------------------------------------------- */
const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    console.log("Cloudinary Config Used:", cloudinary.config());

    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "beyond-waste/products",
        resource_type: "image",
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

export const createProduct = async (req, res, next) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILES:", req.files);

    const {
      name,
      category,
      festival,
      shortDescription,
      description,
      price,
      mrp,
      stock,
      sku,
      featured,
      status,
    } = req.body;

    // Category Check
    const categoryExists = await Category.findById(category);

    if (!categoryExists) {
      throw new ApiError(404, "Category not found");
    }

    // Festival Check
    if (festival) {
      const festivalExists = await Festival.findById(festival);

      if (!festivalExists) {
        throw new ApiError(404, "Festival not found");
      }
    }

    // Duplicate Name
    const productExists = await Product.findOne({ name });

    if (productExists) {
      throw new ApiError(400, "Product already exists");
    }

    // Duplicate SKU
    if (sku) {
      const skuExists = await Product.findOne({ sku });

      if (skuExists) {
        throw new ApiError(400, "SKU already exists");
      }
    }

    // Images
    const images = [];

if (req.files && req.files.length > 0) {
  for (const file of req.files) {
    const result = await uploadToCloudinary(file.buffer);

    images.push({
      url: result.secure_url,
      public_id: result.public_id,
    });
  }
}

    const product = await Product.create({
      name,
      category,
      festival: festival || null,
      shortDescription,
      description,
      images,
      price: Number(price),
      discountPrice: Number(mrp) || 0,
      stock: Number(stock) || 0,
      sku,
      featured: featured === "true" || featured === true,
      status: status || "ACTIVE",
    });

    return res.status(201).json(
      new ApiResponse(201, "Product created successfully", product)
    );
  } catch (error) {
    console.error("CREATE PRODUCT ERROR:", error);
    return next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                               GET PRODUCTS                                 */
/* -------------------------------------------------------------------------- */

export const getProducts = async (req, res) => {
  const {
    page = 1,
    limit = 12,
    search,
    category,
    festival,
    featured,
    status,
  } = req.query;

  const filter = {};

  if (status) {
    filter.status = status;
  } else {
    filter.status = "ACTIVE";
  }

  if (search) {
    filter.name = {
      $regex: search,
      $options: "i",
    };
  }

if (category) {
  const categoryData = await Category.findOne({
    slug: category,
  });

  if (!categoryData) {
    return res.status(200).json(
      new ApiResponse(
        200,
        "Products fetched successfully",
        {
          products: [],
          total: 0,
          page: Number(page),
          pages: 0,
        }
      )
    );
  }

  filter.category = categoryData._id;
}

  if (festival) {
    filter.festival = festival;
  }

  if (featured !== undefined) {
    filter.featured = featured === "true";
  }

  const total = await Product.countDocuments(filter);

  const products = await Product.find(filter)
    .populate("category", "name slug")
    .populate("festival", "name slug")
    .sort({ createdAt: -1 })
    .skip((Number(page) - 1) * Number(limit))
    .limit(Number(limit));

  res.status(200).json(
    new ApiResponse(200, "Products fetched successfully", {
      products,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
    })
  );
};

/* -------------------------------------------------------------------------- */
/*                              GET SINGLE PRODUCT                            */
/* -------------------------------------------------------------------------- */

export const getProduct = async (req, res) => {
  const product = await Product.findOne({
    slug: req.params.slug,
  })
    .populate("category")
    .populate("festival");

  if (!product) {
    throw new ApiError(404, "Product not found");
  }

  res.status(200).json(
    new ApiResponse(200, "Product fetched successfully", product)
  );
};

/* -------------------------------------------------------------------------- */
/*                               UPDATE PRODUCT                               */
/* -------------------------------------------------------------------------- */

export const updateProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    throw new ApiError(404, "Product not found");
  }

  const {
    name,
    category,
    festival,
    shortDescription,
    description,
    mrp,
    salePrice,
    stock,
    sku,
    featured,
    status,
  } = req.body;

  if (category) {
    const categoryExists = await Category.findById(category);

    if (!categoryExists) {
      throw new ApiError(404, "Category not found");
    }

    product.category = category;
  }

  if (festival) {
    const festivalExists = await Festival.findById(festival);

    if (!festivalExists) {
      throw new ApiError(404, "Festival not found");
    }

    product.festival = festival;
  }

  // Duplicate SKU Check
  if (sku && sku !== product.sku) {
    const skuExists = await Product.findOne({ sku });

    if (skuExists) {
      throw new ApiError(400, "SKU already exists");
    }

    product.sku = sku;
  }

  product.name = name ?? product.name;
  product.shortDescription =
    shortDescription ?? product.shortDescription;
  product.description =
    description ?? product.description;
  product.mrp = mrp ?? product.mrp;
  product.salePrice = salePrice ?? product.salePrice;
  product.stock = stock ?? product.stock;

  if (featured !== undefined) {
    product.featured =
      featured === "true" || featured === true;
  }

  if (status) {
    product.status = status;
  }

  // Replace Images
  if (req.files && req.files.length > 0) {
    product.images = req.files.map((file) => ({
      url: file.path,
      public_id: file.filename,
    }));
  }

  await product.save();

  res.status(200).json(
    new ApiResponse(200, "Product updated successfully", product)
  );
};

/* -------------------------------------------------------------------------- */
/*                               DELETE PRODUCT                               */
/* -------------------------------------------------------------------------- */

export const deleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    throw new ApiError(404, "Product not found");
  }

  product.status = "DRAFT";

  await product.save();

  res.status(200).json(
    new ApiResponse(200, "Product deleted successfully")
  );
};

/* -------------------------------------------------------------------------- */
/*                           GET FEATURED PRODUCTS                            */
/* -------------------------------------------------------------------------- */

export const getFeaturedProducts = async (
  req,
  res
) => {

  const products = await Product.find({
    featured: true,
    status: "ACTIVE",
  })
    .populate("category", "name slug")
    .limit(8);

  return res.json(
    new ApiResponse(
      200,
      "Featured products fetched successfully",
      products
    )
  );

};
/* -------------------------------------------------------------------------- */
/*                        GET PRODUCTS BY CATEGORY                            */
/* -------------------------------------------------------------------------- */

export const getProductsByCategory = async (req, res) => {
  const products = await Product.find({
    category: req.params.categoryId,
    status: "ACTIVE",
  }).populate("category", "name slug");

  res.status(200).json(
    new ApiResponse(
      200,
      "Category products fetched successfully",
      products
    )
  );
};

/* -------------------------------------------------------------------------- */
/*                        GET PRODUCTS BY FESTIVAL                            */
/* -------------------------------------------------------------------------- */

export const getProductsByFestival = async (req, res) => {
  const products = await Product.find({
    festival: req.params.festivalId,
    status: "ACTIVE",
  })
    .populate("category", "name slug")
    .populate("festival", "name slug");

  res.status(200).json(
    new ApiResponse(
      200,
      "Festival products fetched successfully",
      products
    )
  );
};

