import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Loader2, Upload, X } from "lucide-react";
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

const EditCategory = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<CategoryForm>();

  const [loading, setLoading] = useState(true);

  const [image, setImage] = useState<File | null>(null);

  const [preview, setPreview] = useState("");

  useEffect(() => {
    loadCategory();
  }, []);

  const loadCategory = async () => {
    try {
      const res = await api.get(`/categories/${id}`);

      const category = res.data.data.category;

      reset({
        name: category.name,
        slug: category.slug,
        featured: category.featured,
        status: category.status,
        seoTitle: category.seoTitle,
        seoDescription: category.seoDescription,
      });

      setPreview(category.image || "");
    } catch {
      toast.error("Unable to load category.");
    } finally {
      setLoading(false);
    }
  };

  const imageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!e.target.files?.length) return;

    const file = e.target.files[0];

    setImage(file);

    setPreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    setImage(null);
    setPreview("");
  };

  const submit = async (data: CategoryForm) => {
    try {
      const formData = new FormData();

      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, String(value));
      });

      if (image) {
        formData.append("image", image);
      }

      if (!preview) {
        formData.append("removeImage", "true");
      }

      await api.put(`/categories/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Category updated successfully.");

      navigate("/categories");
    } catch (err: any) {
      toast.error(
        err.response?.data?.message ||
          "Unable to update category."
      );
    }
  };

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">

        <Loader2
          size={40}
          className="animate-spin"
        />

      </div>
    );
  }

  return (
    <div>

      <div className="mb-8">

        <h1 className="text-4xl font-bold">
          Edit Category
        </h1>

        <p className="mt-2 text-slate-500">
          Update category details.
        </p>

      </div>

      <form
        onSubmit={handleSubmit(submit)}
        className="space-y-8"
      >

        {/* Basic */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Basic Information
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            <div>

              <label className="mb-2 block font-medium">
                Category Name
              </label>

              <input
                {...register("name")}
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

          </div>

        </div>

        {/* Image */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Category Image
          </h2>

          {!preview ? (
            <label className="flex h-56 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 hover:border-emerald-500">

              <Upload size={40} />

              <p className="mt-4">
                Upload Category Image
              </p>

              <input
                hidden
                type="file"
                accept="image/*"
                onChange={imageChange}
              />

            </label>
          ) : (
            <div className="relative w-fit">

              <img
                src={preview}
                className="h-56 rounded-2xl object-cover"
              />

              <button
                type="button"
                onClick={removeImage}
                className="absolute right-3 top-3 rounded-full bg-red-500 p-2 text-white"
              >
                <X size={15} />
              </button>

            </div>
          )}

        </div>

        {/* Settings */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Settings
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            <div>

              <label className="mb-2 block">
                Status
              </label>

              <select
                {...register("status")}
                className="h-12 w-full rounded-xl border px-4"
              >
                <option value="ACTIVE">
                  ACTIVE
                </option>

                <option value="INACTIVE">
                  INACTIVE
                </option>

              </select>

            </div>

            <div className="flex items-center pt-8">

              <label className="flex items-center gap-3">

                <input
                  type="checkbox"
                  {...register("featured")}
                />

                Featured Category

              </label>

            </div>

          </div>

        </div>

        {/* SEO */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            SEO
          </h2>

          <div className="space-y-6">

            <div>

              <label className="mb-2 block">
                SEO Title
              </label>

              <input
                {...register("seoTitle")}
                className="h-12 w-full rounded-xl border px-4"
              />

            </div>

            <div>

              <label className="mb-2 block">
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

        <div className="flex justify-end gap-4">

          <button
            type="button"
            onClick={() => navigate("/categories")}
            className="rounded-xl border px-8 py-3"
          >
            Cancel
          </button>

          <button
            disabled={isSubmitting}
            className="flex items-center gap-2 rounded-xl bg-emerald-600 px-8 py-3 text-white"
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