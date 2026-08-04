import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  Loader2,
  Upload,
  X,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface BlogCategory {
  _id: string;
  name: string;
}

interface FormValues {
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  content: string;
  seoTitle: string;
  seoDescription: string;
  featured: boolean;
  status: "DRAFT" | "PUBLISHED";
}

const AddBlog = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      featured: false,
      status: "DRAFT",
    },
  });

  const [categories, setCategories] =
    useState<BlogCategory[]>([]);

  const [banner, setBanner] =
    useState<File | null>(null);

  const [preview, setPreview] =
    useState("");

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const res = await api.get(
        "/blog-categories"
      );

      setCategories(res.data.data || []);
    } catch {
      toast.error(
        "Unable to load blog categories."
      );
    }
  };

  const generateSlug = (
    title: string
  ) => {
    const slug = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9 ]/g, "")
      .replace(/\s+/g, "-");

    setValue("slug", slug);
  };

  const bannerChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!e.target.files?.length) return;

    const file = e.target.files[0];

    setBanner(file);

    setPreview(
      URL.createObjectURL(file)
    );
  };

  const removeBanner = () => {
    setBanner(null);

    setPreview("");
  };

  const onSubmit = async (
    data: FormValues
  ) => {
    try {
      const formData = new FormData();

      Object.entries(data).forEach(
        ([key, value]) => {
          formData.append(
            key,
            String(value)
          );
        }
      );

      if (banner) {
        formData.append(
          "banner",
          banner
        );
      }

      await api.post(
        "/blogs",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      toast.success(
        "Blog created successfully."
      );

      navigate("/blogs");
    } catch (err: any) {
      console.log(
        err.response?.data
      );

      toast.error(
        err.response?.data
          ?.message ||
          "Unable to create blog."
      );
    }
  };

  return (
    <div>

      <div className="mb-8">

        <h1 className="text-4xl font-bold">
          Add Blog
        </h1>

        <p className="mt-2 text-slate-500">
          Create a new blog post.
        </p>

      </div>

      <form
        onSubmit={handleSubmit(
          onSubmit
        )}
        className="space-y-8"
      >
                {/* =========================
            Basic Information
        ========================== */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Basic Information
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            <div>

              <label className="mb-2 block font-medium">
                Blog Title
              </label>

              <input
                {...register("title")}
                onChange={(e) => {
                  generateSlug(e.target.value);
                  setValue("title", e.target.value);
                }}
                placeholder="Enter Blog Title"
                className="h-12 w-full rounded-xl border px-4 outline-none focus:border-emerald-500"
              />

            </div>

            <div>

              <label className="mb-2 block font-medium">
                Slug
              </label>

              <input
                {...register("slug")}
                className="h-12 w-full rounded-xl border px-4 outline-none focus:border-emerald-500"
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
            Banner Upload
        ========================== */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Blog Banner
          </h2>

          {!preview ? (

            <label className="flex h-64 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 transition hover:border-emerald-500">

              <Upload
                size={42}
                className="text-slate-500"
              />

              <p className="mt-4 text-slate-500">
                Click to Upload Banner
              </p>

              <input
                hidden
                type="file"
                accept="image/*"
                onChange={bannerChange}
              />

            </label>

          ) : (

            <div className="relative w-fit">

              <img
                src={preview}
                className="h-64 rounded-2xl object-cover"
              />

              <button
                type="button"
                onClick={removeBanner}
                className="absolute right-3 top-3 rounded-full bg-red-500 p-2 text-white"
              >
                <X size={16} />
              </button>

            </div>

          )}

        </div>
                {/* =========================
            Description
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
                placeholder="Short description of the blog..."
                className="w-full rounded-xl border p-4"
              />

            </div>

            <div>

              <label className="mb-2 block font-medium">
                Blog Content
              </label>

              <textarea
                rows={12}
                {...register("content")}
                placeholder="Write your complete blog..."
                className="w-full rounded-xl border p-4"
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
                placeholder="SEO Title"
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
                placeholder="SEO Description"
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
            Buttons
        ========================== */}

        <div className="flex justify-end gap-4">

          <button
            type="button"
            onClick={() => navigate("/blogs")}
            className="rounded-xl border px-8 py-3"
          >
            Cancel
          </button>

          <button
            disabled={isSubmitting}
            className="flex items-center gap-2 rounded-xl bg-emerald-600 px-8 py-3 font-medium text-white hover:bg-emerald-700"
          >

            {isSubmitting && (

              <Loader2
                size={18}
                className="animate-spin"
              />

            )}

            Create Blog

          </button>

        </div>

      </form>

    </div>
  );
};

export default AddBlog;