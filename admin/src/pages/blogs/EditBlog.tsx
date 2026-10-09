import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";
import TiptapEditor from "../../components/editor/TiptapEditor";

interface Category {
  _id: string;
  name: string;
}

interface Blog {
  _id: string;

  title: string;

  slug: string;

  banner?: {
    url?: string;
    public_id?: string;
  };

  author?: {
    _id: string;
    firstName: string;
    lastName: string;
  };

  category?: {
    _id: string;
    name: string;
  };

  shortDescription: string;

  content: string;

  featured: boolean;

  status: "DRAFT" | "PUBLISHED";

  seoTitle: string;

  seoDescription: string;
}

interface FormValues {
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  featured: boolean;
  status: "DRAFT" | "PUBLISHED";
  seoTitle: string;
  seoDescription: string;
}

const EditBlog = () => {
  const { slug } = useParams();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { isSubmitting },
  } = useForm<FormValues>();

  const [loading, setLoading] =
    useState(true);

  const [coverImage, setCoverImage] =
    useState<File | null>(null);

  const [existingImage, setExistingImage] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [categories, setCategories] =
    useState<Category[]>([]);

  const title = watch("title");

  /* ============================================================
     AUTO GENERATE SLUG
  ============================================================ */

  useEffect(() => {
    if (!title) return;

    const generatedSlug = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    setValue("slug", generatedSlug);
  }, [title, setValue]);

  /* ============================================================
     LOAD DATA
  ============================================================ */

  useEffect(() => {
    loadCategories();
    loadBlog();
  }, [slug]);

  /* ============================================================
     LOAD CATEGORIES
  ============================================================ */

  const loadCategories = async () => {
    try {
      const res =
        await api.get(
          "/blog-categories"
        );

      const data =
        res.data?.data;

      if (Array.isArray(data)) {
        setCategories(data);
      } else if (
        Array.isArray(data?.categories)
      ) {
        setCategories(
          data.categories
        );
      } else {
        setCategories([]);
      }

    } catch (err: any) {
      console.error(
        "Load categories error:",
        err
      );

      setCategories([]);

      toast.error(
        "Unable to load categories."
      );
    }
  };

  /* ============================================================
     LOAD BLOG BY SLUG
  ============================================================ */

  const loadBlog = async () => {
    if (!slug) {
      toast.error(
        "Blog slug is missing."
      );

      navigate("/blogs");

      return;
    }

    try {
      setLoading(true);

      /*
       * IMPORTANT:
       * Blog is loaded using SLUG.
       *
       * GET /api/blogs/:slug
       */

      const res =
        await api.get(
          `/blogs/${slug}`
        );

      console.log(
        "BLOG RESPONSE:",
        res.data
      );

      let blog: Blog;

      if (
        res.data?.data?.blog
      ) {
        blog =
          res.data.data.blog;
      } else {
        blog =
          res.data.data;
      }

      if (!blog) {
        throw new Error(
          "Blog not found"
        );
      }

      reset({
        title:
          blog.title || "",

        slug:
          blog.slug || "",

        category:
          blog.category?._id || "",

        shortDescription:
          blog.shortDescription ||
          "",

        featured:
          Boolean(
            blog.featured
          ),

        status:
          blog.status ||
          "DRAFT",

        seoTitle:
          blog.seoTitle || "",

        seoDescription:
          blog.seoDescription ||
          "",
      });

      setExistingImage(
        blog.banner?.url || ""
      );

      setDescription(
        blog.content || ""
      );

    } catch (err: any) {
      console.error(
        "Load blog error:",
        err
      );

      toast.error(
        err.response?.data?.message ||
          "Unable to load blog."
      );

      navigate("/blogs");

    } finally {
      setLoading(false);
    }
  };

  /* ============================================================
     IMAGE CHANGE
  ============================================================ */

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file =
      e.target.files?.[0];

    if (!file) return;

    setCoverImage(file);
  };

  /* ============================================================
     SUBMIT
  ============================================================ */

  const onSubmit = async (
    data: FormValues
  ) => {
    if (!slug) {
      toast.error(
        "Blog slug is missing."
      );

      return;
    }

    try {
      const formData =
        new FormData();

      formData.append(
        "title",
        data.title
      );

      formData.append(
        "slug",
        data.slug
      );

      formData.append(
        "category",
        data.category
      );

      formData.append(
        "shortDescription",
        data.shortDescription
      );

      formData.append(
        "content",
        description
      );

      formData.append(
        "status",
        data.status
      );

      formData.append(
        "featured",
        String(data.featured)
      );

      formData.append(
        "seoTitle",
        data.seoTitle
      );

      formData.append(
        "seoDescription",
        data.seoDescription
      );

      if (coverImage) {
        formData.append(
          "banner",
          coverImage
        );
      }

      /*
       * IMPORTANT:
       *
       * PUT /api/blogs/:slug
       */

      await api.put(
        `/blogs/${slug}`,
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      toast.success(
        "Blog updated successfully."
      );

      navigate("/blogs");

    } catch (err: any) {
      console.error(
        "Update blog error:",
        err
      );

      toast.error(
        err.response?.data?.message ||
          "Unable to update blog."
      );
    }
  };

  /* ============================================================
     LOADING
  ============================================================ */

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">

        <Loader2
          size={40}
          className="animate-spin text-emerald-600"
        />

      </div>
    );
  }

  /* ============================================================
     PAGE
  ============================================================ */

  return (
    <div>

      <div className="mb-8">

        <h1 className="text-4xl font-bold text-slate-900">
          Edit Blog
        </h1>

        <p className="mt-2 text-slate-500">
          Update blog information,
          content and SEO.
        </p>

      </div>

      <form
        onSubmit={handleSubmit(
          onSubmit
        )}
        className="space-y-8"
      >

        {/* ======================================================
            BLOG INFORMATION
        ====================================================== */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Blog Information
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            {/* TITLE */}

            <div>

              <label className="mb-2 block font-medium">
                Blog Title
              </label>

              <input
                {...register(
                  "title",
                  {
                    required:
                      "Blog title is required",
                  }
                )}
                className="h-12 w-full rounded-xl border border-slate-200 px-4 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />

            </div>

            {/* SLUG */}

            <div>

              <label className="mb-2 block font-medium">
                Slug
              </label>

              <input
                {...register("slug")}
                className="h-12 w-full rounded-xl border border-slate-200 px-4 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />

              <p className="mt-1 text-xs text-slate-400">
                Used for the blog URL.
              </p>

            </div>

            {/* CATEGORY */}

            <div>

              <label className="mb-2 block font-medium">
                Blog Category
              </label>

              <select
                {...register(
                  "category"
                )}
                className="h-12 w-full rounded-xl border border-slate-200 px-4 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              >

                <option value="">
                  Select Category
                </option>

                {categories.map(
                  (category) => (
                    <option
                      key={
                        category._id
                      }
                      value={
                        category._id
                      }
                    >
                      {
                        category.name
                      }
                    </option>
                  )
                )}

              </select>

            </div>

            {/* STATUS */}

            <div>

              <label className="mb-2 block font-medium">
                Status
              </label>

              <select
                {...register(
                  "status"
                )}
                className="h-12 w-full rounded-xl border border-slate-200 px-4 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              >

                <option value="DRAFT">
                  DRAFT
                </option>

                <option value="PUBLISHED">
                  PUBLISHED
                </option>

              </select>

            </div>

          </div>

        </div>

        {/* ======================================================
            BANNER
        ====================================================== */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Blog Banner
          </h2>

          {existingImage &&
            !coverImage && (

              <div className="mb-6">

                <p className="mb-3 text-sm font-medium text-slate-600">
                  Current Banner
                </p>

                <img
                  src={
                    existingImage
                  }
                  alt="Current blog banner"
                  className="h-64 w-full rounded-2xl object-cover"
                />

              </div>

            )}

          <div>

            <label className="mb-2 block font-medium">
              Replace Banner
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={
                handleImageChange
              }
              className="block w-full rounded-xl border border-slate-200 p-3 text-sm"
            />

          </div>

          {coverImage && (

            <div className="mt-6">

              <p className="mb-3 text-sm font-medium text-slate-600">
                New Banner Preview
              </p>

              <img
                src={URL.createObjectURL(
                  coverImage
                )}
                alt="New blog banner"
                className="h-64 w-full rounded-2xl object-cover"
              />

            </div>

          )}

        </div>

        {/* ======================================================
            CONTENT
        ====================================================== */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Blog Content
          </h2>

          <div className="space-y-6">

            {/* SHORT DESCRIPTION */}

            <div>

              <label className="mb-2 block font-medium">
                Short Description
              </label>

              <textarea
                rows={4}
                {...register(
                  "shortDescription"
                )}
                className="w-full rounded-xl border border-slate-200 p-4 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />

            </div>

            {/* CONTENT */}

            <div>

              <label className="mb-2 block font-medium">
                Blog Content
              </label>

              <TiptapEditor
                value={
                  description
                }
                onChange={
                  setDescription
                }
              />

            </div>

          </div>

        </div>

        {/* ======================================================
            SEO
        ====================================================== */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            SEO
          </h2>

          <div className="space-y-6">

            <div>

              <label className="mb-2 block font-medium">
                SEO Title
              </label>

              <input
                {...register(
                  "seoTitle"
                )}
                className="h-12 w-full rounded-xl border border-slate-200 px-4 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />

            </div>

            <div>

              <label className="mb-2 block font-medium">
                SEO Description
              </label>

              <textarea
                rows={5}
                {...register(
                  "seoDescription"
                )}
                className="w-full rounded-xl border border-slate-200 p-4 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />

            </div>

          </div>

        </div>

        {/* ======================================================
            SETTINGS
        ====================================================== */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Settings
          </h2>

          <label className="flex cursor-pointer items-center gap-3">

            <input
              type="checkbox"
              {...register(
                "featured"
              )}
              className="h-4 w-4 rounded"
            />

            <span className="font-medium">
              Featured Blog
            </span>

          </label>

        </div>

        {/* ======================================================
            ACTIONS
        ====================================================== */}

        <div className="flex justify-end gap-4">

          <button
            type="button"
            onClick={() =>
              navigate(
                "/blogs"
              )
            }
            className="rounded-xl border border-slate-300 px-8 py-3 font-medium transition hover:bg-slate-100"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={
              isSubmitting
            }
            className="flex items-center gap-2 rounded-xl bg-emerald-600 px-8 py-3 font-medium text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
          >

            {isSubmitting && (

              <Loader2
                size={18}
                className="animate-spin"
              />

            )}

            Update Blog

          </button>

        </div>

      </form>

    </div>
  );
};

export default EditBlog;