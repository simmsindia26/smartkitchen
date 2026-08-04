import Blog from "../models/Blog.js";
import BlogCategory from "../models/BlogCategory.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";

import streamifier from "streamifier";
import cloudinary from "../config/cloudinary.js";

/* -------------------------------------------------------------------------- */
/*                            CLOUDINARY UPLOAD                               */
/* -------------------------------------------------------------------------- */

const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "beyond-waste/blogs",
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
/*                               CREATE BLOG                                  */
/* -------------------------------------------------------------------------- */

export const createBlog = async (req, res, next) => {
  try {
    const {
      title,
      category,
      shortDescription,
      content,
      seoTitle,
      seoDescription,
      featured,
      status,
      tags,
    } = req.body;

    const exists = await Blog.findOne({ title });

    if (exists) {
      throw new ApiError(400, "Blog already exists");
    }

    if (category) {
      const categoryExists =
        await BlogCategory.findById(category);

      if (!categoryExists) {
        throw new ApiError(
          404,
          "Blog category not found"
        );
      }
    }

    let banner = {
      url: "",
      public_id: "",
    };

    if (req.file) {
      const result = await uploadToCloudinary(
        req.file.buffer
      );

      banner = {
        url: result.secure_url,
        public_id: result.public_id,
      };
    }

    const blog = await Blog.create({
      title,
      category: category || null,
      banner,
      shortDescription,
      content,
      seoTitle,
      seoDescription,
      tags: tags ? JSON.parse(tags) : [],
      featured:
        featured === "true" || featured === true,
      status: status || "DRAFT",
      author: req.user._id,
    });

    return res.status(201).json(
      new ApiResponse(
        201,
        "Blog created successfully",
        blog
      )
    );
  } catch (error) {
    console.log(error);

    next(error);
  }
};
/* -------------------------------------------------------------------------- */
/*                                GET BLOGS                                   */
/* -------------------------------------------------------------------------- */

export const getBlogs = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      search,
      category,
      featured,
      status,
    } = req.query;

    const filter = {};

    if (status) {
      filter.status = status;
    } else {
      filter.status = "PUBLISHED";
    }

    if (search) {
      filter.title = {
        $regex: search,
        $options: "i",
      };
    }

    if (category) {
      filter.category = category;
    }

    if (featured !== undefined) {
      filter.featured = featured === "true";
    }

    const total = await Blog.countDocuments(filter);

    const blogs = await Blog.find(filter)
      .populate("author", "firstName lastName")
      .populate("category", "name slug")
      .sort({ createdAt: -1 })
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    return res.status(200).json(
      new ApiResponse(
        200,
        "Blogs fetched successfully",
        {
          blogs,
          total,
          page: Number(page),
          pages: Math.ceil(
            total / Number(limit)
          ),
        }
      )
    );
  } catch (error) {
    console.log(error);

    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                             GET SINGLE BLOG                                */
/* -------------------------------------------------------------------------- */

export const getBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findOne({
      slug: req.params.slug,
    })
      .populate(
        "author",
        "firstName lastName avatar"
      )
      .populate("category");

    if (!blog) {
      throw new ApiError(
        404,
        "Blog not found"
      );
    }

    blog.views += 1;

    await blog.save();

    return res.status(200).json(
      new ApiResponse(
        200,
        "Blog fetched successfully",
        blog
      )
    );
  } catch (error) {
    console.log(error);

    next(error);
  }
};
/* -------------------------------------------------------------------------- */
/*                               UPDATE BLOG                                  */
/* -------------------------------------------------------------------------- */

export const updateBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      throw new ApiError(404, "Blog not found");
    }

    const {
      title,
      category,
      shortDescription,
      content,
      seoTitle,
      seoDescription,
      featured,
      status,
      tags,
    } = req.body;

    if (category) {
      const categoryExists =
        await BlogCategory.findById(category);

      if (!categoryExists) {
        throw new ApiError(
          404,
          "Blog category not found"
        );
      }

      blog.category = category;
    }

    blog.title = title ?? blog.title;
    blog.shortDescription =
      shortDescription ?? blog.shortDescription;
    blog.content = content ?? blog.content;
    blog.seoTitle = seoTitle ?? blog.seoTitle;
    blog.seoDescription =
      seoDescription ?? blog.seoDescription;

    if (tags) {
      blog.tags = JSON.parse(tags);
    }

    if (featured !== undefined) {
      blog.featured =
        featured === "true" ||
        featured === true;
    }

    if (status) {
      blog.status = status;
    }

    /* ---------------- Banner Upload ---------------- */

    if (req.file) {
      if (blog.banner?.public_id) {
        await cloudinary.uploader.destroy(
          blog.banner.public_id
        );
      }

      const result = await uploadToCloudinary(
        req.file.buffer
      );

      blog.banner = {
        url: result.secure_url,
        public_id: result.public_id,
      };
    }

    await blog.save();

    return res.status(200).json(
      new ApiResponse(
        200,
        "Blog updated successfully",
        blog
      )
    );
  } catch (error) {
    console.log(error);

    next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                               DELETE BLOG                                  */
/* -------------------------------------------------------------------------- */

export const deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      throw new ApiError(
        404,
        "Blog not found"
      );
    }

    if (blog.banner?.public_id) {
      await cloudinary.uploader.destroy(
        blog.banner.public_id
      );
    }

    await blog.deleteOne();

    return res.status(200).json(
      new ApiResponse(
        200,
        "Blog deleted successfully"
      )
    );
  } catch (error) {
    console.log(error);

    next(error);
  }
};