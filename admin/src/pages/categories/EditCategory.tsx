import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  Loader2,
  Upload,
  X,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface CategoryForm {
  name: string;
  slug: string;
  featured: boolean;
  status: "ACTIVE" | "INACTIVE";
  seoTitle: string;
  seoDescription: string;
}

interface CategoryResponse {
  _id: string;
  name: string;
  slug: string;
  featured: boolean;
  status: "ACTIVE" | "INACTIVE";
  seoTitle?: string;
  seoDescription?: string;
  image?: string | {
    url?: string;
  };
}

const EditCategory = () => {

  const { id } = useParams<{
    id: string;
  }>();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: {
      isSubmitting,
    },
  } = useForm<CategoryForm>();

  const [loading, setLoading] =
    useState(true);

  const [image, setImage] =
    useState<File | null>(null);

  const [preview, setPreview] =
    useState("");

  const [originalImage, setOriginalImage] =
    useState("");

  /* ============================================================
     LOAD CATEGORY
  ============================================================ */

  useEffect(() => {

    if (!id) {
      toast.error(
        "Category ID is missing."
      );

      setLoading(false);

      return;
    }

    loadCategory();

  }, [id]);

  const loadCategory = async () => {

    if (!id) return;

    try {

      setLoading(true);

      const res = await api.get(
        `/categories/${id}`
      );

      /*
       * Supports either:
       *
       * res.data.data.category
       *
       * OR
       *
       * res.data.data
       */

      const category: CategoryResponse =
        res.data?.data?.category ||
        res.data?.data;

      if (!category) {
        throw new Error(
          "Category not found."
        );
      }

      reset({
        name:
          category.name || "",

        slug:
          category.slug || "",

        featured:
          Boolean(
            category.featured
          ),

        status:
          category.status ||
          "ACTIVE",

        seoTitle:
          category.seoTitle || "",

        seoDescription:
          category.seoDescription ||
          "",
      });

      /* IMAGE */

      let imageUrl = "";

      if (
        typeof category.image ===
        "string"
      ) {
        imageUrl =
          category.image;
      } else if (
        category.image?.url
      ) {
        imageUrl =
          category.image.url;
      }

      setPreview(imageUrl);
      setOriginalImage(imageUrl);

    } catch (error: any) {

      console.error(
        "Load category error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to load category."
      );

    } finally {

      setLoading(false);

    }
  };

  /* ============================================================
     IMAGE CHANGE
  ============================================================ */

  const imageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    if (!e.target.files?.length) {
      return;
    }

    const file =
      e.target.files[0];

    setImage(file);

    setPreview(
      URL.createObjectURL(file)
    );
  };

  /* ============================================================
     REMOVE IMAGE
  ============================================================ */

  const removeImage = () => {

    setImage(null);

    setPreview("");

  };

  /* ============================================================
     SUBMIT
  ============================================================ */

  const submit = async (
    data: CategoryForm
  ) => {

    if (!id) {

      toast.error(
        "Category ID is missing."
      );

      return;
    }

    try {

      const formData =
        new FormData();

      formData.append(
        "name",
        data.name
      );

      formData.append(
        "slug",
        data.slug
      );

      formData.append(
        "featured",
        String(
          data.featured
        )
      );

      formData.append(
        "status",
        data.status
      );

      formData.append(
        "seoTitle",
        data.seoTitle || ""
      );

      formData.append(
        "seoDescription",
        data.seoDescription ||
          ""
      );

      /* NEW IMAGE */

      if (image) {

        formData.append(
          "image",
          image
        );

      }

      /*
       * If there was an original image
       * but user removed it, tell backend.
       */

      if (
        originalImage &&
        !preview &&
        !image
      ) {

        formData.append(
          "removeImage",
          "true"
        );

      }

      await api.put(
        `/categories/${id}`,
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      toast.success(
        "Category updated successfully."
      );

      navigate(
        "/categories"
      );

    } catch (error: any) {

      console.error(
        "Update category error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to update category."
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

      {/* HEADER */}

      <div className="mb-8">

        <h1 className="text-4xl font-bold">
          Edit Category
        </h1>

        <p className="mt-2 text-slate-500">
          Update category details.
        </p>

      </div>

      <form
        onSubmit={handleSubmit(
          submit
        )}
        className="space-y-8"
      >

        {/* =====================================================
            BASIC INFORMATION
        ===================================================== */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Basic Information
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            {/* NAME */}

            <div>

              <label className="mb-2 block font-medium">
                Category Name
              </label>

              <input
                {...register("name")}
                className="h-12 w-full rounded-xl border px-4 outline-none transition focus:border-emerald-500"
                placeholder="Category name"
              />

            </div>

            {/* SLUG */}

            <div>

              <label className="mb-2 block font-medium">
                Slug
              </label>

              <input
                {...register("slug")}
                className="h-12 w-full rounded-xl border px-4 outline-none transition focus:border-emerald-500"
                placeholder="category-slug"
              />

            </div>

          </div>

        </div>

        {/* =====================================================
            IMAGE
        ===================================================== */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Category Image
          </h2>

          {!preview ? (

            <label className="flex h-56 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 transition hover:border-emerald-500">

              <Upload
                size={40}
                className="text-slate-400"
              />

              <p className="mt-4 font-medium">
                Upload Category Image
              </p>

              <p className="mt-1 text-sm text-slate-400">
                JPG, PNG or WebP
              </p>

              <input
                hidden
                type="file"
                accept="image/*"
                onChange={
                  imageChange
                }
              />

            </label>

          ) : (

            <div className="relative w-fit">

              <img
                src={preview}
                alt="Category"
                className="h-56 w-56 rounded-2xl object-cover"
              />

              <button
                type="button"
                onClick={
                  removeImage
                }
                className="absolute right-3 top-3 rounded-full bg-red-500 p-2 text-white transition hover:bg-red-600"
              >

                <X size={15} />

              </button>

            </div>

          )}

        </div>

        {/* =====================================================
            SETTINGS
        ===================================================== */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Settings
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            {/* STATUS */}

            <div>

              <label className="mb-2 block font-medium">
                Status
              </label>

              <select
                {...register(
                  "status"
                )}
                className="h-12 w-full rounded-xl border px-4 outline-none"
              >

                <option value="ACTIVE">
                  ACTIVE
                </option>

                <option value="INACTIVE">
                  INACTIVE
                </option>

              </select>

            </div>

            {/* FEATURED */}

            <div className="flex items-center pt-8">

              <label className="flex cursor-pointer items-center gap-3">

                <input
                  type="checkbox"
                  {...register(
                    "featured"
                  )}
                  className="h-5 w-5 rounded"
                />

                <span className="font-medium">
                  Featured Category
                </span>

              </label>

            </div>

          </div>

        </div>

        {/* =====================================================
            SEO
        ===================================================== */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            SEO
          </h2>

          <div className="space-y-6">

            {/* SEO TITLE */}

            <div>

              <label className="mb-2 block font-medium">
                SEO Title
              </label>

              <input
                {...register(
                  "seoTitle"
                )}
                className="h-12 w-full rounded-xl border px-4 outline-none transition focus:border-emerald-500"
                placeholder="SEO title"
              />

            </div>

            {/* SEO DESCRIPTION */}

            <div>

              <label className="mb-2 block font-medium">
                SEO Description
              </label>

              <textarea
                rows={5}
                {...register(
                  "seoDescription"
                )}
                className="w-full rounded-xl border p-4 outline-none transition focus:border-emerald-500"
                placeholder="SEO description"
              />

            </div>

          </div>

        </div>

        {/* =====================================================
            BUTTONS
        ===================================================== */}

        <div className="flex justify-end gap-4">

          <button
            type="button"
            onClick={() =>
              navigate(
                "/categories"
              )
            }
            className="rounded-xl border px-8 py-3 font-medium transition hover:bg-slate-50"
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

            Update Category

          </button>

        </div>

      </form>

    </div>

  );
};

export default EditCategory;