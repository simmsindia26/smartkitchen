import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Loader2, Upload, X } from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";
import TiptapEditor from "../../components/editor/TiptapEditor";

interface Product {
  _id: string;
  name: string;
}

interface EventForm {
  title: string;
  slug: string;
  location: string;
  venue: string;
  organizer: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  shortDescription: string;
  featured: boolean;
  status: "ACTIVE" | "INACTIVE";
  seoTitle: string;
  seoDescription: string;
}

const EditEvent = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = useForm<EventForm>();

  const [loading, setLoading] = useState(true);

  const [description, setDescription] = useState("");

  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

  const [banner, setBanner] = useState<File | null>(null);
  const [bannerPreview, setBannerPreview] = useState("");

  useEffect(() => {
    loadProducts();
    loadEvent();
  }, []);

  const loadProducts = async () => {
    try {
      const res = await api.get("/products");

      setProducts(res.data.data.products || []);
    } catch {
      toast.error("Unable to load products.");
    }
  };

  const loadEvent = async () => {
    try {
      const res = await api.get(`/events/details/${id}`);

      const event = res.data.data;

      setValue("title", event.title);
      setValue("slug", event.slug);
      setValue("location", event.location);
      setValue("venue", event.venue);
      setValue("organizer", event.organizer);
      setValue("startDate", event.startDate?.slice(0, 10));
      setValue("endDate", event.endDate?.slice(0, 10));
      setValue("startTime", event.startTime);
      setValue("endTime", event.endTime);
      setValue("shortDescription", event.shortDescription);
      setValue("featured", event.featured);
      setValue("status", event.status);
      setValue("seoTitle", event.seoTitle);
      setValue("seoDescription", event.seoDescription);

      setDescription(event.description || "");

      setBannerPreview(event.image || "");

      setSelectedProducts(
        event.products?.map((item: any) =>
          typeof item === "string" ? item : item._id
        ) || []
      );
    } catch {
      toast.error("Unable to load event.");
      navigate("/events");
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (value: string) => {
    setValue(
      "slug",
      value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9 ]/g, "")
        .replace(/\s+/g, "-")
    );
  };

  const imageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!e.target.files?.length) return;

    const file = e.target.files[0];

    setBanner(file);

    setBannerPreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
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

  const submit = async (data: EventForm) => {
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
        formData.append("image", banner);
      }

      await api.put(`/events/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Event updated successfully.");

      navigate("/events");
    } catch (err: any) {
      toast.error(
        err.response?.data?.message ||
          "Unable to update event."
      );
    }
  };

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-emerald-600" />
      </div>
    );
  }
    return (
    <div>

      <div className="mb-8">

        <h1 className="text-4xl font-bold">
          Edit Event
        </h1>

        <p className="mt-2 text-slate-500">
          Update event information.
        </p>

      </div>

      <form
        onSubmit={handleSubmit(submit)}
        className="space-y-8"
      >

        {/* Event Information */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Event Information
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            <div>

              <label className="mb-2 block font-medium">
                Event Title
              </label>

              <input
                {...register("title")}
                onChange={(e) => {
                  generateSlug(e.target.value);
                  setValue("title", e.target.value);
                }}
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
                Organizer
              </label>

              <input
                {...register("organizer")}
                className="h-12 w-full rounded-xl border px-4"
              />

            </div>

            <div>

              <label className="mb-2 block font-medium">
                Venue
              </label>

              <input
                {...register("venue")}
                className="h-12 w-full rounded-xl border px-4"
              />

            </div>

            <div>

              <label className="mb-2 block font-medium">
                Location
              </label>

              <input
                {...register("location")}
                className="h-12 w-full rounded-xl border px-4"
              />

            </div>

            <div></div>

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

            <div>

              <label className="mb-2 block font-medium">
                Start Time
              </label>

              <input
                type="time"
                {...register("startTime")}
                className="h-12 w-full rounded-xl border px-4"
              />

            </div>

            <div>

              <label className="mb-2 block font-medium">
                End Time
              </label>

              <input
                type="time"
                {...register("endTime")}
                className="h-12 w-full rounded-xl border px-4"
              />

            </div>

          </div>

        </div>

        {/* Event Banner */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Event Banner
          </h2>

          {!bannerPreview ? (
            <label className="flex h-64 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 hover:border-emerald-600">

              <Upload size={42} />

              <p className="mt-4 text-slate-500">
                Upload Event Banner
              </p>

              <input
                hidden
                type="file"
                accept="image/*"
                onChange={imageChange}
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
                onClick={removeImage}
                className="absolute right-4 top-4 rounded-full bg-red-600 p-2 text-white"
              >
                <X size={16} />
              </button>

            </div>
          )}

        </div>

        {/* Description */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Description
          </h2>

          <textarea
            rows={4}
            {...register("shortDescription")}
            className="mb-6 w-full rounded-xl border p-4"
          />

          <TiptapEditor
            value={description}
            onChange={setDescription}
          />

        </div>

        {/* Related Products */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Related Products
          </h2>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">

            {products.map((product) => (

              <label
                key={product._id}
                className="flex items-center gap-3 rounded-xl border p-4 hover:border-emerald-600"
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

            <div className="flex items-center pt-9">

              <label className="flex items-center gap-3">

                <input
                  type="checkbox"
                  {...register("featured")}
                />

                Featured Event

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

        {/* Actions */}

        <div className="flex justify-end gap-4">

          <button
            type="button"
            onClick={() => navigate("/events")}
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

            Update Event

          </button>

        </div>

      </form>

    </div>
  );
};

export default EditEvent;