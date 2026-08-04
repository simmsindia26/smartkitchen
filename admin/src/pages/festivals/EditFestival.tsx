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

interface FestivalForm {
  name: string;
  slug: string;
  startDate: string;
  endDate: string;
  status: "ACTIVE" | "INACTIVE";
  isCurrent: boolean;
}

const EditFestival = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = useForm<FestivalForm>();

  const [loading, setLoading] = useState(true);

  const [description, setDescription] = useState("");


  const [banner, setBanner] = useState<File | null>(null);

  const [bannerPreview, setBannerPreview] = useState("");

  useEffect(() => {
    loadFestival();
  }, []);

 

  const loadFestival = async () => {

  try {

    const res =
      await api.get(`/festivals/${id}`);

    const festival =
      res.data.data;

    setValue("name", festival.name);

    setValue("slug", festival.slug);

    setValue(
      "startDate",
      festival.startDate.slice(0, 10)
    );

    setValue(
      "endDate",
      festival.endDate.slice(0, 10)
    );

    setValue(
      "status",
      festival.status
    );

    setValue(
      "isCurrent",
      festival.isCurrent
    );

    setDescription(
      festival.description || ""
    );

    setBannerPreview(
      festival.banner?.url || ""
    );

  } catch {

    toast.error(
      "Unable to load festival."
    );

    navigate("/festivals");

  } finally {

    setLoading(false);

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

  const submit = async (data: FestivalForm) => {
    try {
      const formData = new FormData();

      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, String(value));
      });

      formData.append("description", description);



      if (banner) {
        formData.append("banner", banner);
      }

      await api.put(`/festivals/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Festival updated successfully.");

      navigate("/festivals");
    } catch (err: any) {
      toast.error(
        err.response?.data?.message ||
          "Unable to update festival."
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
          Edit Festival
        </h1>

        <p className="mt-2 text-slate-500">
          Update festival information.
        </p>

      </div>

      <form
        onSubmit={handleSubmit(submit)}
        className="space-y-8"
      >

        {/* Festival Information */}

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

        {/* Banner */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Festival Banner
          </h2>

          {!bannerPreview ? (
            <label className="flex h-64 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 hover:border-emerald-600">

              <Upload size={40} />

              <p className="mt-4 text-slate-500">
                Upload Banner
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
                className="absolute right-4 top-4 rounded-full bg-red-600 p-2 text-white"
              >
                <X size={16} />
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

            Update Festival

          </button>

        </div>

      </form>

    </div>
  );
};

export default EditFestival;