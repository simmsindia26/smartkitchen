import Brand from "../models/Brand.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import streamifier from "streamifier";
import cloudinary from "../config/cloudinary.js";
import mongoose from "mongoose";

/* -------------------------------------------------------------------------- */
/*                           CLOUDINARY IMAGE UPLOAD                          */
/* -------------------------------------------------------------------------- */

const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "beyond-waste/brands",
        resource_type: "image",
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    streamifier.createReadStream(buffer).pipe(stream);
  });
};

/* -------------------------------------------------------------------------- */
/*                                CREATE BRAND                                */
/* -------------------------------------------------------------------------- */

export const createBrand = async (req, res, next) => {
  try {
    const { name, description, featured, logo, isActive } = req.body;

    if (!name?.trim()) {
      throw new ApiError(400, "Brand name is required");
    }

    const exists = await Brand.findOne({ name: name.trim() });

    if (exists) {
      throw new ApiError(400, "Brand already exists");
    }

    let image = {
      url: logo ? String(logo).trim() : "",
      public_id: "",
    };

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);

      image = {
        url: result.secure_url,
        public_id: result.public_id,
      };
    }

    const brand = await Brand.create({
      name: name.trim(),
      description: description || "",
      image,
      logo: image.url,
      featured: featured === "true" || featured === true,
      isActive:
        typeof isActive === "undefined"
          ? true
          : isActive === "true" || isActive === true,
    });

    return res.status(201).json(
      new ApiResponse(201, "Brand created successfully", brand)
    );
  } catch (error) {
    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                                 GET BRANDS                                 */
/* -------------------------------------------------------------------------- */

export const getBrands = async (req, res, next) => {
  try {
    const { search, activeOnly } = req.query;

    const matchStage = {};

    if (activeOnly === "true") {
      matchStage.isActive = true;
    }

    if (search?.trim()) {
      const escapedSearch = String(search.trim()).replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );
      matchStage.name = {
        $regex: escapedSearch,
        $options: "i",
      };
    }

    const brands = await Brand.aggregate([
      { $match: matchStage },
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "brand",
          as: "products",
        },
      },
      {
        $addFields: {
          productCount: {
            $size: {
              $filter: {
                input: "$products",
                as: "product",
                cond: {
                  $eq: ["$$product.status", "ACTIVE"],
                },
              },
            },
          },
        },
      },
      {
        $project: {
          products: 0,
        },
      },
      {
        $sort: {
          createdAt: -1,
        },
      },
    ]);

    return res.status(200).json(
      new ApiResponse(200, "Brands fetched successfully", brands)
    );
  } catch (error) {
    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                                  GET BRAND                                 */
/* -------------------------------------------------------------------------- */

export const getBrand = async (req, res, next) => {
  try {
    const { id } = req.params;

    const brand = mongoose.isValidObjectId(id)
      ? await Brand.findById(id)
      : await Brand.findOne({ slug: id });

    if (!brand) {
      throw new ApiError(404, "Brand not found");
    }

    return res.status(200).json(
      new ApiResponse(200, "Brand fetched successfully", brand)
    );
  } catch (error) {
    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                                UPDATE BRAND                                */
/* -------------------------------------------------------------------------- */

export const updateBrand = async (req, res, next) => {
  try {
    const { name, description, isActive, featured, logo, removeImage } =
      req.body;

    const brand = await Brand.findById(req.params.id);

    if (!brand) {
      throw new ApiError(404, "Brand not found");
    }

    if (name !== undefined) {
      const trimmedName = String(name).trim();
      if (!trimmedName) {
        throw new ApiError(400, "Brand name cannot be empty");
      }

      const duplicate = await Brand.findOne({
        name: trimmedName,
        _id: { $ne: brand._id },
      });

      if (duplicate) {
        throw new ApiError(400, "Brand already exists");
      }

      brand.name = trimmedName;
    }

    if (description !== undefined) {
      brand.description = description;
    }

    if (typeof isActive !== "undefined") {
      brand.isActive = isActive === "true" || isActive === true;
    }

    if (typeof featured !== "undefined") {
      brand.featured = featured === "true" || featured === true;
    }

    if (req.file) {
      if (brand.image?.public_id) {
        await cloudinary.uploader.destroy(brand.image.public_id);
      }

      const result = await uploadToCloudinary(req.file.buffer);

      brand.image = {
        url: result.secure_url,
        public_id: result.public_id,
      };
      brand.logo = result.secure_url;
    } else if (removeImage === "true") {
      if (brand.image?.public_id) {
        await cloudinary.uploader.destroy(brand.image.public_id);
      }
      brand.image = { url: "", public_id: "" };
      brand.logo = "";
    } else if (logo !== undefined) {
      const trimmedLogo = String(logo).trim();
      brand.logo = trimmedLogo;
      brand.image = {
        url: trimmedLogo,
        public_id: brand.image?.public_id || "",
      };
    }

    await brand.save();

    return res.status(200).json(
      new ApiResponse(200, "Brand updated successfully", brand)
    );
  } catch (error) {
    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                                DELETE BRAND                                */
/* -------------------------------------------------------------------------- */

export const deleteBrand = async (req, res, next) => {
  try {
    const brand = await Brand.findById(req.params.id);

    if (!brand) {
      throw new ApiError(404, "Brand not found");
    }

    if (brand.image?.public_id) {
      await cloudinary.uploader.destroy(brand.image.public_id);
    }

    await brand.deleteOne();

    return res.status(200).json(
      new ApiResponse(200, "Brand deleted successfully")
    );
  } catch (error) {
    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                               GET HOME BRANDS                              */
/* -------------------------------------------------------------------------- */

export const getHomeBrands = async (req, res, next) => {
  try {
    const brands = await Brand.aggregate([
      {
        $match: {
          isActive: true,
        },
      },
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "brand",
          as: "products",
        },
      },
      {
        $project: {
          name: 1,
          slug: 1,
          image: 1,
          logo: 1,
          featured: 1,
          productCount: {
            $size: {
              $filter: {
                input: "$products",
                as: "product",
                cond: {
                  $eq: ["$$product.status", "ACTIVE"],
                },
              },
            },
          },
        },
      },
      {
        $sort: {
          productCount: -1,
        },
      },
      {
        $limit: 8,
      },
    ]);

    return res.json(
      new ApiResponse(200, "Brands fetched successfully", brands)
    );
  } catch (error) {
    next(error);
  }
};
