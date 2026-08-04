import mongoose from "mongoose";

const heroSlideSchema = new mongoose.Schema(
  {
    badge: {
      type: String,
      default: "",
      trim: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    subtitle: {
      type: String,
      default: "",
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    image: {
      url: {
        type: String,
        required: true,
      },

      public_id: {
        type: String,
        required: true,
      },
    },

    primaryButton: {
      text: {
        type: String,
        default: "",
      },

      link: {
        type: String,
        default: "/shop",
      },
    },

    secondaryButton: {
      text: {
        type: String,
        default: "",
      },

      link: {
        type: String,
        default: "/about",
      },
    },

    order: {
      type: Number,
      default: 0,
    },

    active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "HeroSlide",
  heroSlideSchema
);