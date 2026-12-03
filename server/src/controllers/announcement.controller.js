
import Announcement from "../models/Announcement.js";

const isValidId = (id) => /^[a-f\d]{24}$/i.test(id);

const getAnnouncementPayload = (body) => {
  const allowedFields = [
    "message",
    "href",
    "icon",
    "active",
    "order",
    "startAt",
    "endAt",
    "backgroundColor",
    "textColor",
  ];

  return Object.fromEntries(
    allowedFields
      .filter((field) => body[field] !== undefined)
      .map((field) => [field, body[field]])
  );
};

// Public: get currently visible announcements
export const getActiveAnnouncements = async (req, res, next) => {
  try {
    const now = new Date();

    const announcements = await Announcement.find({
      active: true,
      $and: [
        {
          $or: [
            { startAt: null },
            { startAt: { $exists: false } },
            { startAt: { $lte: now } },
          ],
        },
        {
          $or: [
            { endAt: null },
            { endAt: { $exists: false } },
            { endAt: { $gte: now } },
          ],
        },
      ],
    })
      .sort({ order: 1, createdAt: -1 })
      .select(
        "message href icon order backgroundColor textColor"
      )
      .lean();

    res.status(200).json({
      success: true,
      data: announcements,
    });
  } catch (error) {
    next(error);
  }
};

// Admin: get all announcements
export const getAnnouncements = async (req, res, next) => {
  try {
    const announcements = await Announcement.find()
      .sort({ order: 1, createdAt: -1 })
      .lean();

    res.status(200).json({
      success: true,
      data: announcements,
    });
  } catch (error) {
    next(error);
  }
};

// Admin: create announcement
export const createAnnouncement = async (req, res, next) => {
  try {
    const payload = getAnnouncementPayload(req.body);

    if (!payload.message?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Announcement message is required.",
      });
    }

    if (
      payload.startAt &&
      payload.endAt &&
      new Date(payload.startAt) > new Date(payload.endAt)
    ) {
      return res.status(400).json({
        success: false,
        message: "End date must be after the start date.",
      });
    }

    const announcement = await Announcement.create(payload);

    res.status(201).json({
      success: true,
      message: "Announcement created successfully.",
      data: announcement,
    });
  } catch (error) {
    next(error);
  }
};

// Admin: update announcement
export const updateAnnouncement = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid announcement ID.",
      });
    }

    const payload = getAnnouncementPayload(req.body);

    if (
      payload.message !== undefined &&
      !payload.message.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Announcement message cannot be empty.",
      });
    }

    const existing = await Announcement.findById(id);

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Announcement not found.",
      });
    }

    const startAt =
      payload.startAt !== undefined
        ? payload.startAt
        : existing.startAt;

    const endAt =
      payload.endAt !== undefined
        ? payload.endAt
        : existing.endAt;

    if (
      startAt &&
      endAt &&
      new Date(startAt) > new Date(endAt)
    ) {
      return res.status(400).json({
        success: false,
        message: "End date must be after the start date.",
      });
    }

    Object.assign(existing, payload);
    await existing.save();

    res.status(200).json({
      success: true,
      message: "Announcement updated successfully.",
      data: existing,
    });
  } catch (error) {
    next(error);
  }
};

// Admin: delete announcement
export const deleteAnnouncement = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid announcement ID.",
      });
    }

    const announcement = await Announcement.findByIdAndDelete(id);

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: "Announcement not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Announcement deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};
