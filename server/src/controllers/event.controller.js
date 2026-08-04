import Event from "../models/Event.js";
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
          folder: "beyond-waste/events",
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

export const createEvent = async (
  req,
  res,
  next
) => {

  try {

    console.log("BODY :", req.body);
    console.log("FILES :", req.files);

    const {
      title,
      description,
      date,
      location,
      organizer,
      status,
      featured,
    } = req.body;

    const exists =
      await Event.findOne({
        title,
      });

    if (exists) {
      throw new ApiError(
        400,
        "Event already exists"
      );
    }

    let banner = {
      url: "",
      public_id: "",
    };

    if (
      req.files &&
      req.files.banner &&
      req.files.banner.length > 0
    ) {

      const result =
        await uploadToCloudinary(
          req.files.banner[0].buffer
        );

      banner = {
        url: result.secure_url,
        public_id: result.public_id,
      };

    }

    const gallery = [];

    if (
      req.files &&
      req.files.gallery &&
      req.files.gallery.length > 0
    ) {

      for (const file of req.files.gallery) {

        const result =
          await uploadToCloudinary(
            file.buffer
          );

        gallery.push({
          url: result.secure_url,
          public_id: result.public_id,
        });

      }

    }

    const event =
      await Event.create({

        title,

        description,

        banner,

        gallery,

        date,

        location,

        organizer,

        status:
          status || "UPCOMING",

        featured:
          featured === "true" ||
          featured === true,

      });

    return res.status(201).json(
      new ApiResponse(
        201,
        "Event created successfully",
        event
      )
    );

  } catch (error) {

    console.error(
      "CREATE EVENT ERROR:",
      error
    );

    return next(error);

  }

};

/* -------------------------------------------------------------------------- */
/*                               GET EVENTS                                   */
/* -------------------------------------------------------------------------- */

export const getEvents = async (
  req,
  res,
  next
) => {

  try {

    const events =
      await Event.find()
        .sort({
          date: 1,
        });

    return res.status(200).json(
      new ApiResponse(
        200,
        "Events fetched successfully",
        events
      )
    );

  } catch (error) {

    return next(error);

  }

};

/* -------------------------------------------------------------------------- */
/*                              GET SINGLE EVENT                              */
/* -------------------------------------------------------------------------- */

export const getEvent = async (
  req,
  res,
  next
) => {

  try {

    const event =
      await Event.findOne({
        slug: req.params.slug,
      });

    if (!event) {

      throw new ApiError(
        404,
        "Event not found"
      );

    }

    return res.status(200).json(
      new ApiResponse(
        200,
        "Event fetched successfully",
        event
      )
    );

  } catch (error) {

    return next(error);

  }

};

/* -------------------------------------------------------------------------- */
/*                               UPDATE EVENT                                 */
/* -------------------------------------------------------------------------- */

export const updateEvent = async (
  req,
  res,
  next
) => {

  try {

    const event =
      await Event.findById(
        req.params.id
      );

    if (!event) {

      throw new ApiError(
        404,
        "Event not found"
      );

    }

    const {
      title,
      description,
      date,
      location,
      organizer,
      status,
      featured,
    } = req.body;

    if (title)
      event.title = title;

    if (description)
      event.description = description;

    if (date)
      event.date = date;

    if (location)
      event.location = location;

    if (organizer)
      event.organizer = organizer;

    if (status)
      event.status = status;

    if (
      featured !== undefined
    ) {

      event.featured =
        featured === "true" ||
        featured === true;

    }

    if (
      req.files &&
      req.files.banner &&
      req.files.banner.length > 0
    ) {

      const result =
        await uploadToCloudinary(
          req.files.banner[0].buffer
        );

      event.banner = {
        url: result.secure_url,
        public_id: result.public_id,
      };

    }

    if (
      req.files &&
      req.files.gallery &&
      req.files.gallery.length > 0
    ) {

      const gallery = [];

      for (const file of req.files.gallery) {

        const result =
          await uploadToCloudinary(
            file.buffer
          );

        gallery.push({
          url: result.secure_url,
          public_id: result.public_id,
        });

      }

      event.gallery = gallery;

    }

    await event.save();

    return res.status(200).json(
      new ApiResponse(
        200,
        "Event updated successfully",
        event
      )
    );

  } catch (error) {

    return next(error);

  }

};

/* -------------------------------------------------------------------------- */
/*                               DELETE EVENT                                 */
/* -------------------------------------------------------------------------- */

export const deleteEvent = async (
  req,
  res,
  next
) => {

  try {

    const event =
      await Event.findById(
        req.params.id
      );

    if (!event) {

      throw new ApiError(
        404,
        "Event not found"
      );

    }

    await event.deleteOne();

    return res.status(200).json(
      new ApiResponse(
        200,
        "Event deleted successfully"
      )
    );

  } catch (error) {

    return next(error);

  }

};
export const getEventById = async (req, res) => {

  const event = await Event.findById(
    req.params.id
  );

  if (!event) {
    throw new ApiError(
      404,
      "Event not found"
    );
  }

  res.json(
    new ApiResponse(
      200,
      "Event fetched successfully",
      event
    )
  );

};