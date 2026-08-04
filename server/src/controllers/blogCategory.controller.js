import BlogCategory from "../models/BlogCategory.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import streamifier from "streamifier";
import cloudinary from "../config/cloudinary.js";

/* -------------------------------------------------------------------------- */
/*                           CLOUDINARY IMAGE UPLOAD                          */
/* -------------------------------------------------------------------------- */

const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "beyond-waste/blog-categories",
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
/*                           CREATE BLOG CATEGORY                             */
/* -------------------------------------------------------------------------- */

export const createBlogCategory = async (req, res, next) => {
  try {
    const { name, description, seoTitle, seoDescription } = req.body;

    const exists = await BlogCategory.findOne({ name });

    if (exists) {
      throw new ApiError(400, "Blog category already exists");
    }

    let image = {
      url: "",
      public_id: "",
    };

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);

      image = {
        url: result.secure_url,
        public_id: result.public_id,
      };
    }

    const category = await BlogCategory.create({
      name,
      description,
      seoTitle,
      seoDescription,
      image,
    });

    return res.status(201).json(
      new ApiResponse(
        201,
        "Blog category created successfully",
        category
      )
    );
  } catch (error) {
    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                           GET BLOG CATEGORIES                              */
/* -------------------------------------------------------------------------- */

export const getBlogCategories = async (req, res, next) => {
  try {
    const { search = "" } = req.query;

    const filter = {};

    if (search) {
      filter.name = {
        $regex: search,
        $options: "i",
      };
    }

    const categories = await BlogCategory.find(filter).sort({
      createdAt: -1,
    });

    return res.status(200).json(
      new ApiResponse(
        200,
        "Blog categories fetched successfully",
        categories
      )
    );
  } catch (error) {
    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                           GET SINGLE BLOG CATEGORY                         */
/* -------------------------------------------------------------------------- */

export const getBlogCategory = async (req, res, next) => {
  try {
    const category = await BlogCategory.findById(req.params.id);

    if (!category) {
      throw new ApiError(404, "Blog category not found");
    }

    return res.status(200).json(
      new ApiResponse(
        200,
        "Blog category fetched successfully",
        category
      )
    );
  } catch (error) {
    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                           UPDATE BLOG CATEGORY                             */
/* -------------------------------------------------------------------------- */

export const updateBlogCategory = async (req, res, next) => {
  try {
    const {
      name,
      description,
      seoTitle,
      seoDescription,
      isActive,
    } = req.body;

    const category = await BlogCategory.findById(req.params.id);

    if (!category) {
      throw new ApiError(404, "Blog category not found");
    }

    category.name = name ?? category.name;
    category.description =
      description ?? category.description;
    category.seoTitle =
      seoTitle ?? category.seoTitle;
    category.seoDescription =
      seoDescription ?? category.seoDescription;

    if (typeof isActive !== "undefined") {
      category.isActive =
        isActive === "true" || isActive === true;
    }

    if (req.file) {
      if (category.image?.public_id) {
        await cloudinary.uploader.destroy(
          category.image.public_id
        );
      }

      const result = await uploadToCloudinary(
        req.file.buffer
      );

      category.image = {
        url: result.secure_url,
        public_id: result.public_id,
      };
    }

    await category.save();

    return res.status(200).json(
      new ApiResponse(
        200,
        "Blog category updated successfully",
        category
      )
    );
  } catch (error) {
    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                           DELETE BLOG CATEGORY                             */
/* -------------------------------------------------------------------------- */

export const deleteBlogCategory = async (req, res, next) => {
  try {
    const category = await BlogCategory.findById(req.params.id);

    if (!category) {
      throw new ApiError(404, "Blog category not found");
    }

    if (category.image?.public_id) {
      await cloudinary.uploader.destroy(
        category.image.public_id
      );
    }

    await category.deleteOne();

    return res.status(200).json(
      new ApiResponse(
        200,
        "Blog category deleted successfully"
      )
    );
  } catch (error) {
    next(error);
  }
};