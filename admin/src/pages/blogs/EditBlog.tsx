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

  banner: {
    url: string;
    public_id: string;
  };

  author: {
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
  const { id } = useParams();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { isSubmitting },
  } = useForm<FormValues>();

  const [coverImage, setCoverImage] =
    useState<File | null>(null);

  const [existingImage, setExistingImage] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [categories, setCategories] =
    useState<Category[]>([]);

  const title = watch("title");

  useEffect(() => {
    if (title) {
      setValue(
        "slug",
        title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "")
      );
    }
  }, [title, setValue]);

  useEffect(() => {
    loadCategories();
    loadBlog();
  }, []);

  const loadCategories = async () => {
    try {
      const res = await api.get(
        "/blog-categories"
      );

      setCategories(res.data.data || []);
    } catch (err: any) {
      console.log(err.response?.data);

      toast.error(
        "Unable to load categories."
      );
    }
  };

  const loadBlog = async () => {
    try {
      const res = await api.get(
        `/blogs/edit/${id}`
      );

      const blog: Blog = res.data.data;

      reset({
        title: blog.title,
        slug: blog.slug,
        category:
          blog.category?._id || "",
        shortDescription:
          blog.shortDescription,
        featured: blog.featured,
        status: blog.status,
        seoTitle: blog.seoTitle,
        seoDescription:
          blog.seoDescription,
      });

      setExistingImage(
        blog.banner?.url || ""
      );

      setDescription(
        blog.content || ""
      );
    } catch (err: any) {
      console.log(
        err.response?.data
      );

      toast.error(
        "Unable to load blog."
      );

      navigate("/blogs");
    }
  };

  const onSubmit = async (
    data: FormValues
  ) => {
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

      await api.put(
        `/blogs/${id}`,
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
      console.log(
        err.response?.data
      );

      toast.error(
        err.response?.data
          ?.message ||
          "Unable to update blog."
      );
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* =========================
            Blog Information
        ========================== */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Blog Information
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            <div>

              <label className="mb-2 block font-medium">
                Blog Title
              </label>

              <input
                {...register("title", {
                  required: true,
                })}
                className="h-12 w-full rounded-xl border px-4"
              />

            </div>

            <div>

              <label className="mb-2 block font-medium">
                Slug
              </label>

              <input
                {...register("slug")}
                className="h-12 w-full rounded-xl border px-4"
              />

            </div>

            <div>

              <label className="mb-2 block font-medium">
                Blog Category
              </label>

              <select
                {...register("category")}
                className="h-12 w-full rounded-xl border px-4"
              >

                <option value="">
                  Select Category
                </option>

                {categories.map((category) => (

                  <option
                    key={category._id}
                    value={category._id}
                  >
                    {category.name}
                  </option>

                ))}

              </select>

            </div>

            <div>

              <label className="mb-2 block font-medium">
                Status
              </label>

              <select
                {...register("status")}
                className="h-12 w-full rounded-xl border px-4"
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

        {/* =========================
            Banner Image
        ========================== */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Blog Banner
          </h2>

          {existingImage && !coverImage && (

            <img
              src={existingImage}
              className="mb-6 h-64 rounded-2xl object-cover"
            />

          )}

          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setCoverImage(
                e.target.files?.[0] || null
              )
            }
          />

          {coverImage && (

            <img
              src={URL.createObjectURL(
                coverImage
              )}
              className="mt-6 h-64 rounded-2xl object-cover"
            />

          )}

        </div>

        {/* =========================
            Blog Content
        ========================== */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Blog Content
          </h2>

          <div className="space-y-6">

            <div>

              <label className="mb-2 block font-medium">
                Short Description
              </label>

              <textarea
                rows={4}
                {...register("shortDescription")}
                className="w-full rounded-xl border p-4"
              />

            </div>

            <div>

              <label className="mb-2 block font-medium">
                Blog Content
              </label>

              <TiptapEditor
                value={description}
                onChange={setDescription}
              />

            </div>

          </div>

        </div>

        {/* =========================
            SEO
        ========================== */}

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
                {...register("seoTitle")}
                className="h-12 w-full rounded-xl border px-4"
              />

            </div>

            <div>

              <label className="mb-2 block font-medium">
                SEO Description
              </label>

              <textarea
                rows={5}
                {...register("seoDescription")}
                className="w-full rounded-xl border p-4"
              />

            </div>

          </div>

        </div>

        {/* =========================
            Settings
        ========================== */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Settings
          </h2>

          <label className="flex items-center gap-3">

            <input
              type="checkbox"
              {...register("featured")}
            />

            Featured Blog

          </label>

        </div>

        {/* =========================
            Actions
        ========================== */}

        <div className="flex justify-end gap-4">

          <button
            type="button"
            onClick={() =>
              navigate("/blogs")
            }
            className="rounded-xl border border-slate-300 px-8 py-3 font-medium hover:bg-slate-100"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 rounded-xl bg-emerald-600 px-8 py-3 font-medium text-white hover:bg-emerald-700 disabled:opacity-50"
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