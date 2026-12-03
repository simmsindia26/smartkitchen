
import mongoose from "mongoose";

const announcementSchema = new mongoose.Schema(
  {
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 300,
    },
    href: {
      type: String,
      default: "",
      trim: true,
    },
    icon: {
      type: String,
      default: "✦",
    },
    active: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
    startAt: {
      type: Date,
      default: null,
    },
    endAt: {
      type: Date,
      default: null,
    },
    backgroundColor: {
      type: String,
      default: "#294536",
    },
    textColor: {
      type: String,
      default: "#FFFDF5",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Announcement", announcementSchema);
