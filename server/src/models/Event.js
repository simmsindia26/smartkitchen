import mongoose from "mongoose";
import slugify from "slugify";

const imageSchema = new mongoose.Schema(
  {
    url: {
      type: String,
      default: "",
    },
    public_id: {
      type: String,
      default: "",
    },
  },
  { _id: false }
);

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },

    banner: imageSchema,

    description: {
      type: String,
      default: "",
    },

    date: {
      type: Date,
      required: true,
    },

    location: {
      type: String,
      default: "",
    },

    organizer: {
      type: String,
      default: "Smart Kitchen",
    },

    sponsors: [
      {
        name: String,
        logo: imageSchema,
        website: String,
      },
    ],

    gallery: [imageSchema],

    status: {
      type: String,
      enum: ["UPCOMING", "COMPLETED"],
      default: "UPCOMING",
    },

    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

eventSchema.pre("save", function () {
  if (this.isModified("title")) {
    this.slug = slugify(this.title, {
      lower: true,
      strict: true,
    });
  }
});

export default mongoose.model("Event", eventSchema);