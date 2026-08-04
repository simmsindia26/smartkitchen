import Festival from "../models/Festival.js";
import Product from "../models/Product.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import streamifier from "streamifier";
import cloudinary from "../config/cloudinary.js";

/* -------------------------------------------------------------------------- */
/*                            CLOUDINARY UPLOAD                               */
/* -------------------------------------------------------------------------- */

const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {

    console.log(
      "Cloudinary Config Used:",
      cloudinary.config()
    );

    const uploadStream =
      cloudinary.uploader.upload_stream(
        {
          folder: "beyond-waste/festivals",
          resource_type: "image",
        },
        (error, result) => {

          if (error) {

            console.error(
              "Cloudinary Upload Error:",
              error
            );

            return reject(error);

          }

          resolve(result);

        }
      );

    streamifier
      .createReadStream(buffer)
      .pipe(uploadStream);

  });
};

/* -------------------------------------------------------------------------- */
/*                             CREATE FESTIVAL                                */
/* -------------------------------------------------------------------------- */

export const createFestival = async (
  req,
  res,
  next
) => {

  try {

    console.log("BODY :", req.body);
    console.log("FILE :", req.file);

    const {
      name,
      description,
      startDate,
      endDate,
      status,
      isCurrent,
    } = req.body;

    if (
      !name ||
      !startDate ||
      !endDate
    ) {
      throw new ApiError(
        400,
        "Name, Start Date and End Date are required."
      );
    }

    const exists =
      await Festival.findOne({
        name,
      });

    if (exists) {
      throw new ApiError(
        400,
        "Festival already exists"
      );
    }

    let banner = {
      url: "",
      public_id: "",
    };

    if (req.file) {

      const result =
        await uploadToCloudinary(
          req.file.buffer
        );

      banner = {
        url: result.secure_url,
        public_id: result.public_id,
      };

    }

    const festival =
      await Festival.create({

        name,

        description,

        banner,

        startDate,

        endDate,

        status:
          status || "ACTIVE",

        isCurrent:
          isCurrent === "true" ||
          isCurrent === true,

      });

    return res.status(201).json(
      new ApiResponse(
        201,
        "Festival created successfully",
        festival
      )
    );

  } catch (error) {

    console.error(
      "CREATE FESTIVAL ERROR:",
      error
    );

    return next(error);

  }

};
/* -------------------------------------------------------------------------- */
/*                             GET FESTIVALS                                  */
/* -------------------------------------------------------------------------- */

export const getFestivals = async (
  req,
  res,
  next
) => {

  try {

    const { search } = req.query;

    const filter = {};

    if (search) {

      filter.name = {
        $regex: search,
        $options: "i",
      };

    }

    const festivals = await Festival.find(filter)
      .lean()
      .sort({
        startDate: 1,
      });

    for (const festival of festivals) {

      festival.productCount =
        await Product.countDocuments({
          festival: festival._id,
          status: "ACTIVE",
        });

    }

    return res.status(200).json(
      new ApiResponse(
        200,
        "Festivals fetched successfully",
        {
          festivals,
        }
      )
    );

  } catch (error) {

    return next(error);

  }

};

/* -------------------------------------------------------------------------- */
/*                           GET SINGLE FESTIVAL                              */
/* -------------------------------------------------------------------------- */

export const getFestival = async (
  req,
  res,
  next
) => {

  try {

    const festival =
      await Festival.findOne({
        slug: req.params.slug,
      });

    if (!festival) {

      throw new ApiError(
        404,
        "Festival not found"
      );

    }

    const products =
      await Product.find({

        festival: festival._id,

        status: "ACTIVE",

      })
        .populate(
          "category",
          "name slug"
        )
        .sort({
          createdAt: -1,
        });

    return res.status(200).json(
      new ApiResponse(
        200,
        "Festival fetched successfully",
        {
          festival,
          products,
        }
      )
    );

  } catch (error) {

    return next(error);

  }

};
/* -------------------------------------------------------------------------- */
/*                            UPDATE FESTIVAL                                 */
/* -------------------------------------------------------------------------- */

export const updateFestival = async (
  req,
  res,
  next
) => {

  try {

    const festival =
      await Festival.findById(
        req.params.id
      );

    if (!festival) {
      throw new ApiError(
        404,
        "Festival not found"
      );
    }

    const {
      name,
      description,
      startDate,
      endDate,
      status,
      isCurrent,
    } = req.body;

    /* ---------------- Duplicate Name Check ---------------- */

    if (
      name &&
      name !== festival.name
    ) {

      const exists =
        await Festival.findOne({
          name,
          _id: {
            $ne: festival._id,
          },
        });

      if (exists) {
        throw new ApiError(
          400,
          "Festival already exists"
        );
      }

      festival.name = name;

    }

    if (description !== undefined) {
      festival.description =
        description;
    }

    if (startDate) {
      festival.startDate =
        startDate;
    }

    if (endDate) {
      festival.endDate =
        endDate;
    }

    if (status) {
      festival.status =
        status;
    }

    if (
      isCurrent !== undefined
    ) {

      festival.isCurrent =
        isCurrent === "true" ||
        isCurrent === true;

    }

    /* ---------------- Banner Upload ---------------- */

    if (req.file) {

      // Delete old banner
      if (
        festival.banner?.public_id
      ) {

        await cloudinary.uploader.destroy(
          festival.banner.public_id
        );

      }

      const result =
        await uploadToCloudinary(
          req.file.buffer
        );

      festival.banner = {
        url: result.secure_url,
        public_id:
          result.public_id,
      };

    }

    await festival.save();

    return res.status(200).json(
      new ApiResponse(
        200,
        "Festival updated successfully",
        festival
      )
    );

  } catch (error) {

    console.error(
      "UPDATE FESTIVAL ERROR:",
      error
    );

    return next(error);

  }

};

/* -------------------------------------------------------------------------- */
/*                            DELETE FESTIVAL                                 */
/* -------------------------------------------------------------------------- */

export const deleteFestival = async (
  req,
  res,
  next
) => {

  try {

    const festival =
      await Festival.findById(
        req.params.id
      );

    if (!festival) {
      throw new ApiError(
        404,
        "Festival not found"
      );
    }

    /* ---------------- Delete Banner ---------------- */

    if (
      festival.banner?.public_id
    ) {

      await cloudinary.uploader.destroy(
        festival.banner.public_id
      );

    }

    await festival.deleteOne();

    return res.status(200).json(
      new ApiResponse(
        200,
        "Festival deleted successfully"
      )
    );

  } catch (error) {

    console.error(
      "DELETE FESTIVAL ERROR:",
      error
    );

    return next(error);

  }

};

export const getCurrentFestival = async (
  req,
  res
) => {

  const festival =
    await Festival.findOne({
      isCurrent: true,
      status: "ACTIVE",
    });

  if (!festival) {

    return res.json(
      new ApiResponse(
        200,
        "No current festival",
        {
          festival: null,
          products: [],
        }
      )
    );

  }

  let products =
    await Product.find({
      festival: festival._id,
      featured: true,
      status: "ACTIVE",
    })
      .populate(
        "category",
        "name slug"
      )
      .limit(4);

  if (products.length < 4) {

    products =
      await Product.find({
        festival: festival._id,
        status: "ACTIVE",
      })
        .populate(
          "category",
          "name slug"
        )
        .limit(4);

  }

  return res.json(
    new ApiResponse(
      200,
      "Current festival fetched successfully",
      {
        festival,
        products,
      }
    )
  );

};