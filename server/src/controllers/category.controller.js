import Category from "../models/Category.js";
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
        folder: "beyond-waste/categories",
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
/*                              CREATE CATEGORY                               */
/* -------------------------------------------------------------------------- */

export const createCategory = async (req, res, next) => {
  try {
    const { name, description } = req.body;

    const exists = await Category.findOne({ name });

    if (exists) {
      throw new ApiError(400, "Category already exists");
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

    const category = await Category.create({
      name,
      description,
      image,
    });

    return res.status(201).json(
      new ApiResponse(
        201,
        "Category created successfully",
        category
      )
    );
  } catch (error) {
    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                              GET CATEGORIES                                */
/* -------------------------------------------------------------------------- */

export const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find().sort({
      createdAt: -1,
    });

    return res.status(200).json(
      new ApiResponse(
        200,
        "Categories fetched successfully",
        categories
      )
    );
  } catch (error) {
    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                              GET CATEGORY                                  */
/* -------------------------------------------------------------------------- */

export const getCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      throw new ApiError(404, "Category not found");
    }

    return res.status(200).json(
      new ApiResponse(
        200,
        "Category fetched successfully",
        category
      )
    );
  } catch (error) {
    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                              UPDATE CATEGORY                               */
/* -------------------------------------------------------------------------- */

export const updateCategory = async (req, res, next) => {
  try {
    const { name, description, isActive } = req.body;

    const category = await Category.findById(req.params.id);

    if (!category) {
      throw new ApiError(404, "Category not found");
    }

    category.name = name ?? category.name;
    category.description =
      description ?? category.description;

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
        "Category updated successfully",
        category
      )
    );
  } catch (error) {
    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                              DELETE CATEGORY                               */
/* -------------------------------------------------------------------------- */

export const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      throw new ApiError(404, "Category not found");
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
        "Category deleted successfully"
      )
    );
  } catch (error) {
    next(error);
  }
};

export const getHomeCategories = async (req, res) => {
  const categories = await Category.aggregate([
    {
      $match: {
        isActive: true,
      },
    },
    {
      $lookup: {
        from: "products",
        localField: "_id",
        foreignField: "category",
        as: "products",
      },
    },
    {
      $project: {
        name: 1,
        slug: 1,
        image: 1,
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
    new ApiResponse(
      200,
      "Categories fetched successfully",
      categories
    )
  );
};