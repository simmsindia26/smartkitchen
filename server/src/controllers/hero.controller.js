import HeroSlide from "../models/HeroSlide.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";

import streamifier from "streamifier";
import cloudinary from "../config/cloudinary.js";

/* -------------------------------------------------------------------------- */
/*                            CLOUDINARY UPLOAD                               */
/* -------------------------------------------------------------------------- */

const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    console.log("Cloudinary Config Used:", cloudinary.config());

    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "beyond-waste/hero",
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

/* -------------------------------------------------------------------------- */
/*                           GET ACTIVE HERO SLIDES                           */
/* -------------------------------------------------------------------------- */

export const getHeroSlides = async (req, res) => {
  const slides = await HeroSlide.find({
    active: true,
  }).sort({
    order: 1,
  });

  return res.status(200).json(
    new ApiResponse(
      200,
      "Hero slides fetched successfully",
      slides
    )
  );
};

/* -------------------------------------------------------------------------- */
/*                           GET ADMIN HERO SLIDES                            */
/* -------------------------------------------------------------------------- */

export const getAdminHeroSlides = async (
  req,
  res
) => {
  const slides = await HeroSlide.find().sort({
    order: 1,
  });

  return res.status(200).json(
    new ApiResponse(
      200,
      "Hero slides fetched successfully",
      slides
    )
  );
};

/* -------------------------------------------------------------------------- */
/*                            GET SINGLE HERO SLIDE                           */
/* -------------------------------------------------------------------------- */

export const getHeroSlide = async (
  req,
  res
) => {
  const slide = await HeroSlide.findById(
    req.params.id
  );

  if (!slide) {
    throw new ApiError(
      404,
      "Hero slide not found"
    );
  }

  return res.status(200).json(
    new ApiResponse(
      200,
      "Hero slide fetched successfully",
      slide
    )
  );
};

/* -------------------------------------------------------------------------- */
/*                             CREATE HERO SLIDE                              */
/* -------------------------------------------------------------------------- */

export const createHeroSlide = async (
  req,
  res,
  next
) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    if (!req.file) {
      throw new ApiError(
        400,
        "Hero image is required"
      );
    }

    const result =
      await uploadToCloudinary(
        req.file.buffer
      );

    const slide =
      await HeroSlide.create({
        badge: req.body.badge,

        title: req.body.title,

        subtitle: req.body.subtitle,

        description:
          req.body.description,

        image: {
          url: result.secure_url,
          public_id: result.public_id,
        },

        primaryButton: {
          text:
            req.body.primaryButtonText,

          link:
            req.body.primaryButtonLink,
        },

        secondaryButton: {
          text:
            req.body.secondaryButtonText,

          link:
            req.body.secondaryButtonLink,
        },

        order:
          Number(req.body.order) || 0,

        active:
          req.body.active === "false"
            ? false
            : true,
      });

    return res.status(201).json(
      new ApiResponse(
        201,
        "Hero slide created successfully",
        slide
      )
    );
  } catch (error) {
    console.error(
      "CREATE HERO ERROR:",
      error
    );
    return next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                             UPDATE HERO SLIDE                              */
/* -------------------------------------------------------------------------- */

export const updateHeroSlide = async (
  req,
  res,
  next
) => {
  try {
    const slide =
      await HeroSlide.findById(
        req.params.id
      );

    if (!slide) {
      throw new ApiError(
        404,
        "Hero slide not found"
      );
    }

    if (req.file) {
      if (slide.image.public_id) {
        await cloudinary.uploader.destroy(
          slide.image.public_id
        );
      }

      const result =
        await uploadToCloudinary(
          req.file.buffer
        );

      slide.image = {
        url: result.secure_url,
        public_id: result.public_id,
      };
    }

    slide.badge =
      req.body.badge ??
      slide.badge;

    slide.title =
      req.body.title ??
      slide.title;

    slide.subtitle =
      req.body.subtitle ??
      slide.subtitle;

    slide.description =
      req.body.description ??
      slide.description;

    slide.primaryButton = {
      text:
        req.body.primaryButtonText ??
        slide.primaryButton.text,

      link:
        req.body.primaryButtonLink ??
        slide.primaryButton.link,
    };

    slide.secondaryButton = {
      text:
        req.body.secondaryButtonText ??
        slide.secondaryButton.text,

      link:
        req.body.secondaryButtonLink ??
        slide.secondaryButton.link,
    };

    if (
      req.body.order !== undefined
    ) {
      slide.order = Number(
        req.body.order
      );
    }

    if (
      req.body.active !== undefined
    ) {
      slide.active =
        req.body.active === "true";
    }

    await slide.save();

    return res.status(200).json(
      new ApiResponse(
        200,
        "Hero slide updated successfully",
        slide
      )
    );
  } catch (error) {
    console.error(
      "UPDATE HERO ERROR:",
      error
    );
    return next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                             DELETE HERO SLIDE                              */
/* -------------------------------------------------------------------------- */

export const deleteHeroSlide = async (
  req,
  res,
  next
) => {
  try {
    const slide =
      await HeroSlide.findById(
        req.params.id
      );

    if (!slide) {
      throw new ApiError(
        404,
        "Hero slide not found"
      );
    }

    if (slide.image.public_id) {
      await cloudinary.uploader.destroy(
        slide.image.public_id
      );
    }

    await slide.deleteOne();

    return res.status(200).json(
      new ApiResponse(
        200,
        "Hero slide deleted successfully"
      )
    );
  } catch (error) {
    console.error(
      "DELETE HERO ERROR:",
      error
    );
    return next(error);
  }
};