import crypto from "crypto";

import ServiceBooking from "../models/serviceBooking.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";

/*
 * ==========================================================
 * GENERATE UNIQUE CODE
 * ==========================================================
 */

const generateCode = async (prefix) => {
  let code;
  let exists = true;

  while (exists) {
    const random = crypto
      .randomBytes(4)
      .toString("hex")
      .toUpperCase();

    code = `${prefix}-${random}`;

    if (prefix === "BOOK") {
      exists = await ServiceBooking.exists({
        bookingCode: code,
      });
    } else {
      exists = await ServiceBooking.exists({
        "payment.paymentCode": code,
      });
    }
  }

  return code;
};

/*
 * ==========================================================
 * CREATE BOOKING
 * ==========================================================
 */

export const createServiceBooking = async (
  req,
  res,
  next
) => {
  try {
    const {
      service,
      customerName,
      phone,
      email,
      address,
      preferredDate,
      preferredTime,
      note,
      amount,
      paymentMethod,
    } = req.body;

    if (!service) {
      throw new ApiError(
        400,
        "Please select a service."
      );
    }

    if (!customerName?.trim()) {
      throw new ApiError(
        400,
        "Customer name is required."
      );
    }

    if (!phone?.trim()) {
      throw new ApiError(
        400,
        "Phone number is required."
      );
    }

    if (!address?.trim()) {
      throw new ApiError(
        400,
        "Address is required."
      );
    }

    if (!preferredDate) {
      throw new ApiError(
        400,
        "Preferred date is required."
      );
    }

    if (!preferredTime) {
      throw new ApiError(
        400,
        "Preferred time is required."
      );
    }

    const bookingCode =
      await generateCode("BOOK");

    const paymentCode =
      await generateCode("PAY");

    const booking = await ServiceBooking.create({
      user: req.user._id,

      bookingCode,

      service,

      customerName: customerName.trim(),

      phone: phone.trim(),

      email: email?.trim() || "",

      address: address.trim(),

      preferredDate,

      preferredTime,

      note: note?.trim() || "",

      amount: Number(amount) || 0,

      status: "PENDING",

      payment: {
        method:
          paymentMethod === "UPI"
            ? "UPI"
            : "MANUAL",

        status: "PENDING",

        paymentCode,

        transactionId: "",

        submittedAt: null,

        confirmedAt: null,

        confirmedBy: null,

        note: "",
      },
    });

    return res.status(201).json(
      new ApiResponse(
        201,
        "Service booked successfully.",
        {
          bookingId: booking._id,
          bookingCode: booking.bookingCode,
          paymentCode:
            booking.payment.paymentCode,
          amount: booking.amount,
        }
      )
    );
  } catch (error) {
    return next(error);
  }
};

/*
 * ==========================================================
 * CUSTOMER BOOKINGS
 * ==========================================================
 */

export const getMyServiceBookings = async (
  req,
  res,
  next
) => {
  try {
    const bookings =
      await ServiceBooking.find({
        user: req.user._id,
      })
        .sort({ createdAt: -1 })
        .lean();

    return res.status(200).json(
      new ApiResponse(
        200,
        "Bookings fetched successfully.",
        bookings
      )
    );
  } catch (error) {
    return next(error);
  }
};

/*
 * ==========================================================
 * GET SINGLE BOOKING
 * ==========================================================
 */

export const getServiceBooking = async (
  req,
  res,
  next
) => {
  try {
    const booking =
      await ServiceBooking.findById(
        req.params.id
      )
        .populate(
          "user",
          "name email phone"
        )
        .populate(
          "payment.confirmedBy",
          "name email"
        );

    if (!booking) {
      throw new ApiError(
        404,
        "Service booking not found."
      );
    }

    const isOwner =
      booking.user?._id?.toString() ===
      req.user._id.toString();

    const isAdmin =
      req.user.role === "admin" ||
      req.user.isAdmin === true;

    if (!isOwner && !isAdmin) {
      throw new ApiError(
        403,
        "You are not allowed to view this booking."
      );
    }

    return res.status(200).json(
      new ApiResponse(
        200,
        "Booking fetched successfully.",
        booking
      )
    );
  } catch (error) {
    return next(error);
  }
};

/*
 * ==========================================================
 * ADMIN — GET ALL BOOKINGS
 * ==========================================================
 */

export const getAllServiceBookings = async (
  req,
  res,
  next
) => {
  try {
    const bookings =
      await ServiceBooking.find()
        .populate(
          "user",
          "name email phone"
        )
        .populate(
          "payment.confirmedBy",
          "name email"
        )
        .sort({ createdAt: -1 });

    return res.status(200).json(
      new ApiResponse(
        200,
        "Service bookings fetched successfully.",
        bookings
      )
    );
  } catch (error) {
    return next(error);
  }
};

/*
 * ==========================================================
 * ADMIN — CHANGE BOOKING STATUS
 * ==========================================================
 */

export const updateServiceBookingStatus =
  async (req, res, next) => {
    try {
      const { status } = req.body;

      const allowedStatuses = [
        "PENDING",
        "CONFIRMED",
        "IN_PROGRESS",
        "COMPLETED",
        "CANCELLED",
      ];

      if (
        !allowedStatuses.includes(status)
      ) {
        throw new ApiError(
          400,
          "Invalid booking status."
        );
      }

      const booking =
        await ServiceBooking.findById(
          req.params.id
        );

      if (!booking) {
        throw new ApiError(
          404,
          "Service booking not found."
        );
      }

      booking.status = status;

      await booking.save();

      return res.status(200).json(
        new ApiResponse(
          200,
          "Booking status updated successfully.",
          booking
        )
      );
    } catch (error) {
      return next(error);
    }
  };

/*
 * ==========================================================
 * ADMIN — PAYMENT STATUS
 * ==========================================================
 */

export const updateServicePayment =
  async (req, res, next) => {
    try {
      const {
        status,
        transactionId,
        note,
      } = req.body;

      const allowedStatuses = [
        "PENDING",
        "SUBMITTED",
        "PAID",
        "REJECTED",
      ];

      if (
        !allowedStatuses.includes(status)
      ) {
        throw new ApiError(
          400,
          "Invalid payment status."
        );
      }

      const booking =
        await ServiceBooking.findById(
          req.params.id
        );

      if (!booking) {
        throw new ApiError(
          404,
          "Service booking not found."
        );
      }

      booking.payment.status = status;

      if (
        transactionId !== undefined
      ) {
        booking.payment.transactionId =
          transactionId.trim();
      }

      if (note !== undefined) {
        booking.payment.note =
          note.trim();
      }

      if (status === "PAID") {
        booking.payment.confirmedAt =
          new Date();

        booking.payment.confirmedBy =
          req.user._id;

        /*
         * Automatically confirm the
         * service after payment.
         */

        if (
          booking.status === "PENDING"
        ) {
          booking.status = "CONFIRMED";
        }
      }

      if (status === "REJECTED") {
        booking.payment.confirmedAt =
          null;

        booking.payment.confirmedBy =
          null;
      }

      await booking.save();

      return res.status(200).json(
        new ApiResponse(
          200,
          "Payment status updated successfully.",
          booking
        )
      );
    } catch (error) {
      return next(error);
    }
  };

/*
 * ==========================================================
 * CUSTOMER — SUBMIT PAYMENT REFERENCE
 * ==========================================================
 *
 * Optional manual payment submission.
 *
 * Customer enters their transaction ID.
 * Admin later confirms it.
 *
 */

export const submitServicePayment =
  async (req, res, next) => {
    try {
      const {
        transactionId,
      } = req.body;

      if (!transactionId?.trim()) {
        throw new ApiError(
          400,
          "Transaction ID is required."
        );
      }

      const booking =
        await ServiceBooking.findOne({
          _id: req.params.id,
          user: req.user._id,
        });

      if (!booking) {
        throw new ApiError(
          404,
          "Service booking not found."
        );
      }

      if (
        booking.payment.status ===
        "PAID"
      ) {
        throw new ApiError(
          400,
          "Payment has already been confirmed."
        );
      }

      booking.payment.transactionId =
        transactionId.trim();

      booking.payment.status =
        "SUBMITTED";

      booking.payment.submittedAt =
        new Date();

      await booking.save();

      return res.status(200).json(
        new ApiResponse(
          200,
          "Payment submitted successfully.",
          booking
        )
      );
    } catch (error) {
      return next(error);
    }
  };
