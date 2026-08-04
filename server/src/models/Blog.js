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
  {
    _id: false,
  }
);

const blogSchema = new mongoose.Schema(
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

    /* Blog Category */
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "BlogCategory",
      default: null,
    },

    /* Banner Image */
    banner: imageSchema,

    /* Short Summary */
    shortDescription: {
      type: String,
      maxlength: 250,
      default: "",
    },

    /* Main Content */
    content: {
      type: String,
      required: true,
    },

    /* SEO */
    seoTitle: {
      type: String,
      default: "",
    },

    seoDescription: {
      type: String,
      default: "",
    },

    seoKeywords: [
      {
        type: String,
      },
    ],

    /* Tags */
    tags: [
      {
        type: String,
      },
    ],

    /* Author */
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    /* Status */
    status: {
      type: String,
      enum: ["DRAFT", "PUBLISHED"],
      default: "DRAFT",
    },

    /* Featured Blog */
    featured: {
      type: Boolean,
      default: false,
    },

    /* Statistics */
    views: {
      type: Number,
      default: 0,
    },

    readingTime: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

blogSchema.pre("save", function () {
  if (this.isModified("title")) {
    this.slug = slugify(this.title, {
      lower: true,
      strict: true,
      trim: true,
    });
  }

});

export default mongoose.model("Blog", blogSchema);