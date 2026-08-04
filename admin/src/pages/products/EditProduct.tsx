import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Loader2, Upload, X } from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface Category {
  _id: string;
  name: string;
}

interface Festival {
  _id: string;
  name: string;
}

interface ExistingImage {
  _id?: string;
  url: string;
}

interface ProductForm {
  name: string;
  slug: string;
  category: string;
  festival: string;
  price: number;
  mrp: number;
  stock: number;
  featured: boolean;
  status: string;
  shortDescription: string;
  description: string;
}

const EditProduct = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<ProductForm>();

  const [loading, setLoading] = useState(true);

  const [categories, setCategories] = useState<Category[]>([]);
  const [festivals, setFestivals] = useState<Festival[]>([]);

  const [existingImages, setExistingImages] = useState<
    ExistingImage[]
  >([]);

  const [newImages, setNewImages] = useState<File[]>([]);
  const [previewImages, setPreviewImages] = useState<
    string[]
  >([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [productRes, categoryRes, festivalRes] =
        await Promise.all([
          api.get(`/products/${id}`),
          api.get("/categories"),
          api.get("/festivals"),
        ]);

      const product = productRes.data.data.product;

      reset({
        name: product.name,
        slug: product.slug,
        category: product.category?._id,
        festival: product.festival?._id,
        price: product.price,
        mrp: product.mrp,
        stock: product.stock,
        featured: product.featured,
        status: product.status,
        shortDescription: product.shortDescription,
        description: product.description,
      });

      setExistingImages(product.images || []);

      setCategories(
        categoryRes.data.data.categories || []
      );

      setFestivals(
        festivalRes.data.data.festivals || []
      );
    } catch (err) {
      toast.error("Unable to load product.");
    } finally {
      setLoading(false);
    }
  };

  const imageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!e.target.files) return;

    const files = Array.from(e.target.files);

    setNewImages((prev) => [...prev, ...files]);

    setPreviewImages((prev) => [
      ...prev,
      ...files.map((file) =>
        URL.createObjectURL(file)
      ),
    ]);
  };

  const removeExistingImage = (index: number) => {
    setExistingImages((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  const removeNewImage = (index: number) => {
    setNewImages((prev) =>
      prev.filter((_, i) => i !== index)
    );

    setPreviewImages((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  const submit = async (data: ProductForm) => {
    try {
      const formData = new FormData();

      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, String(value));
      });

      formData.append(
        "existingImages",
        JSON.stringify(existingImages)
      );

      newImages.forEach((file) => {
        formData.append("images", file);
      });

      await api.put(
        `/products/${id}`,
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      toast.success("Product updated.");

      navigate("/products");
    } catch (err: any) {
      toast.error(
        err.response?.data?.message ||
          "Update failed."
      );
    }
  };

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">

        <Loader2
          className="animate-spin"
          size={40}
        />

      </div>
    );
  }

  return (
    <div>

      <div className="mb-8">

        <h1 className="text-4xl font-bold">
          Edit Product
        </h1>

        <p className="mt-2 text-slate-500">
          Update your product information.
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

            <input
              {...register("name")}
              placeholder="Product Name"
              className="h-12 rounded-xl border px-4"
            />

            <input
              {...register("slug")}
              placeholder="Slug"
              className="h-12 rounded-xl border px-4"
            />

            <select
              {...register("category")}
              className="h-12 rounded-xl border px-4"
            >

              <option value="">
                Select Category
              </option>

              {categories.map((item) => (
                <option
                  key={item._id}
                  value={item._id}
                >
                  {item.name}
                </option>
              ))}

            </select>

            <select
              {...register("festival")}
              className="h-12 rounded-xl border px-4"
            >

              <option value="">
                Select Festival
              </option>

              {festivals.map((item) => (
                <option
                  key={item._id}
                  value={item._id}
                >
                  {item.name}
                </option>
              ))}

            </select>

          </div>

        </div>

        {/* Pricing */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <div className="grid gap-6 md:grid-cols-4">

            <input
              type="number"
              {...register("price")}
              placeholder="Price"
              className="h-12 rounded-xl border px-4"
            />

            <input
              type="number"
              {...register("mrp")}
              placeholder="MRP"
              className="h-12 rounded-xl border px-4"
            />

            <input
              type="number"
              {...register("stock")}
              placeholder="Stock"
              className="h-12 rounded-xl border px-4"
            />

            <select
              {...register("status")}
              className="h-12 rounded-xl border px-4"
            >

              <option value="ACTIVE">
                ACTIVE
              </option>

              <option value="DRAFT">
                DRAFT
              </option>

              <option value="OUT_OF_STOCK">
                OUT OF STOCK
              </option>

            </select>

          </div>

        </div>

        {/* Existing Images */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-xl font-semibold">
            Existing Images
          </h2>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-6">

            {existingImages.map((img, index) => (
              <div
                key={index}
                className="relative"
              >

                <img
                  src={img.url}
                  className="h-28 w-full rounded-xl object-cover"
                />

                <button
                  type="button"
                  onClick={() =>
                    removeExistingImage(index)
                  }
                  className="absolute right-2 top-2 rounded-full bg-red-500 p-1 text-white"
                >
                  <X size={14} />
                </button>

              </div>
            ))}

          </div>

        </div>

        {/* Upload */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <label className="flex h-44 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed">

            <Upload size={40} />

            <p className="mt-3">
              Upload New Images
            </p>

            <input
              hidden
              multiple
              type="file"
              accept="image/*"
              onChange={imageChange}
            />

          </label>

          <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-6">

            {previewImages.map((img, index) => (
              <div
                key={index}
                className="relative"
              >

                <img
                  src={img}
                  className="h-28 w-full rounded-xl object-cover"
                />

                <button
                  type="button"
                  onClick={() =>
                    removeNewImage(index)
                  }
                  className="absolute right-2 top-2 rounded-full bg-red-500 p-1 text-white"
                >
                  <X size={14} />
                </button>

              </div>
            ))}

          </div>

        </div>

        {/* Description */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <textarea
            rows={3}
            {...register("shortDescription")}
            placeholder="Short Description"
            className="mb-5 w-full rounded-xl border p-4"
          />

          <textarea
            rows={8}
            {...register("description")}
            placeholder="Description"
            className="w-full rounded-xl border p-4"
          />

        </div>

        {/* Featured */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <label className="flex items-center gap-3">

            <input
              type="checkbox"
              {...register("featured")}
            />

            Featured Product

          </label>

        </div>

        <div className="flex justify-end gap-4">

          <button
            type="button"
            onClick={() =>
              navigate("/products")
            }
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
                className="animate-spin"
                size={18}
              />
            )}

            Update Product

          </button>

        </div>

      </form>

    </div>
  );
};

export default EditProduct;