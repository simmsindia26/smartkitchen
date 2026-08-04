import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import TiptapEditor from "../../components/editor/TiptapEditor";
import { Loader2, Upload, X } from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface Product {
  _id: string;
  name: string;
}

interface FestivalForm {
  name: string;
  slug: string;
  startDate: string;
  endDate: string;
  status: "ACTIVE" | "INACTIVE";
  isCurrent: boolean;
}

const AddFestival = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = useForm<FestivalForm>({
    defaultValues: {
      status: "ACTIVE",
    },
  });

  const [description, setDescription] = useState("");

  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

  const [banner, setBanner] = useState<File | null>(null);

  const [bannerPreview, setBannerPreview] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const res = await api.get("/products");

      setProducts(res.data.data.products || []);
    } catch {
      toast.error("Unable to load products.");
    }
  };

  const generateSlug = (value: string) => {
    const slug = value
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

    setBannerPreview(URL.createObjectURL(file));
  };


  const removeBanner = () => {
    setBanner(null);
    setBannerPreview("");
  };

  const toggleProduct = (id: string) => {
    if (selectedProducts.includes(id)) {
      setSelectedProducts((prev) =>
        prev.filter((item) => item !== id)
      );
    } else {
      setSelectedProducts((prev) => [...prev, id]);
    }
  };

  const submit = async (data: FestivalForm) => {
    try {
      const formData = new FormData();

      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, String(value));
      });

      formData.append("description", description);

      formData.append(
        "products",
        JSON.stringify(selectedProducts)
      );
      
      if (banner) {
        formData.append("banner", banner);
      }

      await api.post("/festivals", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Festival created successfully.");

      navigate("/festivals");
    } catch (err: any) {
      toast.error(
        err.response?.data?.message ||
          "Unable to create festival."
      );
    }
  };
    return (
    <div>

      <div className="mb-8">

        <h1 className="text-4xl font-bold">
          Add Festival
        </h1>

        <p className="mt-2 text-slate-500">
          Create a new festival campaign.
        </p>

      </div>

      <form
        onSubmit={handleSubmit(submit)}
        className="space-y-8"
      >

        {/* Basic Information */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Festival Information
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            <div>

              <label className="mb-2 block font-medium">
                Festival Name
              </label>

              <input
                {...register("name")}
                onChange={(e) => {
                  generateSlug(e.target.value);
                  setValue("name", e.target.value);
                }}
                className="h-12 w-full rounded-xl border px-4"
                placeholder="Diwali"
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
                Start Date
              </label>

              <input
                type="date"
                {...register("startDate")}
                className="h-12 w-full rounded-xl border px-4"
              />

            </div>

            <div>

              <label className="mb-2 block font-medium">
                End Date
              </label>

              <input
                type="date"
                {...register("endDate")}
                className="h-12 w-full rounded-xl border px-4"
              />

            </div>

          </div>

        </div>

        {/* Festival Banner */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Festival Banner
          </h2>

          {!bannerPreview ? (
            <label className="flex h-64 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 hover:border-emerald-500">

              <Upload size={42} />

              <p className="mt-4 text-slate-500">
                Upload Festival Banner
              </p>

              <input
                hidden
                type="file"
                accept="image/*"
                onChange={bannerChange}
              />

            </label>
          ) : (
            <div className="relative">

              <img
                src={bannerPreview}
                className="h-72 w-full rounded-2xl object-cover"
              />

              <button
                type="button"
                onClick={removeBanner}
                className="absolute right-4 top-4 rounded-full bg-red-500 p-2 text-white"
              >
                <X size={16} />
              </button>

            </div>
          )}

        </div>

        {/* Products */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Related Products
          </h2>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">

            {products.map((product) => (

              <label
                key={product._id}
                className="flex items-center gap-3 rounded-xl border p-4 hover:border-emerald-500"
              >

                <input
                  type="checkbox"
                  checked={selectedProducts.includes(product._id)}
                  onChange={() =>
                    toggleProduct(product._id)
                  }
                />

                <span>{product.name}</span>

              </label>

            ))}

          </div>

        </div>

        {/* Settings */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Settings
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            <div>

              <label className="mb-2 block font-medium">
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

            

          </div>

        </div>

        {/* Actions */}

        <div className="flex justify-end gap-4">

          <button
            type="button"
            onClick={() => navigate("/festivals")}
            className="rounded-xl border px-8 py-3"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 rounded-xl bg-emerald-600 px-8 py-3 font-medium text-white hover:bg-emerald-700"
          >

            {isSubmitting && (
              <Loader2
                size={18}
                className="animate-spin"
              />
            )}

            Create Festival

          </button>

        </div>

      </form>

    </div>
  );
};

export default AddFestival;