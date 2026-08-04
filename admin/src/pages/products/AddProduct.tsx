import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Upload, X, Loader2 } from "lucide-react";

import api from "../../services/api";

interface Category {
  _id: string;
  name: string;
}

interface Festival {
  _id: string;
  name: string;
}

interface FormValues {
  name: string;
  slug: string;
  category: string;
  festival: string;
  price: number;
  mrp: number;
  stock: number;
  sku: string;
  featured: boolean;
  status: string;
  shortDescription: string;
  description: string;
}

const AddProduct = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      featured: false,
      status: "ACTIVE",
    },
  });

  const [categories, setCategories] = useState<Category[]>([]);
  const [festivals, setFestivals] = useState<Festival[]>([]);
  const [images, setImages] = useState<File[]>([]);
  const [preview, setPreview] = useState<string[]>([]);

  useEffect(() => {
    loadData();
  }, []);

const loadData = async () => {
  try {
    const [categoryRes, festivalRes] = await Promise.all([
      api.get("/categories"),
      api.get("/festivals"),
    ]);

    setCategories(categoryRes.data.data || []);
setFestivals(festivalRes.data.data.festivals || []);
  } catch (err) {
    console.error(err);
    toast.error("Failed to load categories");
  }
};

  const imageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!e.target.files) return;

    const files = Array.from(e.target.files);

    setImages(files);

    setPreview(
      files.map((file) => URL.createObjectURL(file))
    );
  };

  const removeImage = (index: number) => {
    setImages((prev) =>
      prev.filter((_, i) => i !== index)
    );

    setPreview((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  const generateSlug = (value: string) => {
    const slug = value
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, "")
      .replace(/\s+/g, "-");

    setValue("slug", slug);
  };

const onSubmit = async (data: FormValues) => {
  try {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("slug", data.slug);
    formData.append("category", data.category);

    if (data.festival) {
      formData.append("festival", data.festival);
    }

    formData.append("price", String(data.price));
    formData.append("mrp", String(data.mrp));
    formData.append("stock", String(data.stock));

    if (data.sku) {
      formData.append("sku", data.sku);
    }

    formData.append(
      "featured",
      String(data.featured)
    );

    formData.append("status", data.status);
    formData.append(
      "shortDescription",
      data.shortDescription
    );
    formData.append(
      "description",
      data.description
    );

    images.forEach((img) => {
      formData.append("images", img);
    });

    await api.post("/products", formData);

    toast.success("Product created successfully");

    navigate("/products");
  } catch (error: any) {
    console.error(error);

    toast.error(
      error.response?.data?.message ||
        "Something went wrong."
    );
  }
};
  return (
    <div>

      <div className="mb-8">

        <h1 className="text-4xl font-bold">
          Add Product
        </h1>

        <p className="mt-2 text-slate-500">
          Create a new product.
        </p>

      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-8"
      >

        {/* Basic */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Basic Information
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            <div>

              <label>Name</label>

              <input
                {...register("name")}
                onChange={(e) => {
                  generateSlug(e.target.value);
                  setValue("name", e.target.value);
                }}
                className="mt-2 h-12 w-full rounded-xl border px-4"
              />

            </div>

            <div>

              <label>Slug</label>

              <input
                {...register("slug")}
                className="mt-2 h-12 w-full rounded-xl border px-4"
              />

            </div>

            <div>

              <label>Category</label>

              <select
                {...register("category")}
                className="mt-2 h-12 w-full rounded-xl border px-4"
              >
                <option value="">
                  Select Category
                </option>

                {categories.map((cat) => (
                  <option
                    key={cat._id}
                    value={cat._id}
                  >
                    {cat.name}
                  </option>
                ))}

              </select>

            </div>

            <div>

              <label>Festival</label>

              <select
                {...register("festival")}
                className="mt-2 h-12 w-full rounded-xl border px-4"
              >
                <option value="">
                  Select Festival
                </option>

                {festivals.map((festival) => (
                  <option
                    key={festival._id}
                    value={festival._id}
                  >
                    {festival.name}
                  </option>
                ))}

              </select>

            </div>

          </div>

        </div>

        {/* Pricing */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Pricing
          </h2>

          <div className="grid gap-6 md:grid-cols-4">

            <div>

              <label>Sale Price</label>

              <input
                type="number"
                {...register("price")}
                className="mt-2 h-12 w-full rounded-xl border px-4"
              />

            </div>

            <div>

              <label>MRP</label>

              <input
                type="number"
                {...register("mrp")}
                className="mt-2 h-12 w-full rounded-xl border px-4"
              />

            </div>

            <div>

              <label>Stock</label>

              <input
                type="number"
                {...register("stock")}
                className="mt-2 h-12 w-full rounded-xl border px-4"
              />

            </div>

            <div>

              <label>Status</label>

              <select
                {...register("status")}
                className="mt-2 h-12 w-full rounded-xl border px-4"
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

        </div>

        {/* Images */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Product Images
          </h2>

          <label className="flex h-44 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed">

            <Upload size={40} />

            <p className="mt-3">
              Click to Upload Images
            </p>

            <input
              multiple
              hidden
              type="file"
              accept="image/*"
              onChange={imageChange}
            />

          </label>

          <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-6">

            {preview.map((img, index) => (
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
                    removeImage(index)
                  }
                  className="absolute right-2 top-2 rounded-full bg-red-500 p-1 text-white"
                >
                  <X size={15} />
                </button>

              </div>
            ))}

          </div>

        </div>

        {/* Description */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Description
          </h2>

          <textarea
            rows={3}
            {...register("shortDescription")}
            placeholder="Short Description"
            className="mb-5 w-full rounded-xl border p-4"
          />

          <textarea
            rows={8}
            {...register("description")}
            placeholder="Product Description"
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
            onClick={() => navigate("/products")}
            className="rounded-xl border px-8 py-3"
          >
            Cancel
          </button>

          <button
            disabled={isSubmitting}
            className="flex items-center gap-2 rounded-xl bg-emerald-600 px-8 py-3 font-medium text-white"
          >
            {isSubmitting && (
              <Loader2
                className="animate-spin"
                size={18}
              />
            )}

            Create Product

          </button>

        </div>

      </form>

    </div>
  );
};

export default AddProduct;