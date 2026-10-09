import { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  Loader2,
  Upload,
  X,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface FestivalForm {
  name: string;
  slug: string;
  startDate: string;
  endDate: string;
  status: "ACTIVE" | "INACTIVE";
  isCurrent: boolean;
}

interface Festival {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  startDate: string;
  endDate: string;
  status: "ACTIVE" | "INACTIVE";
  isCurrent: boolean;
  banner?: {
    url?: string;
    public_id?: string;
  };
}

const EditFestival = () => {
  const { slug } = useParams<{
    slug: string;
  }>();

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    formState: {
      isSubmitting,
    },
  } = useForm<FestivalForm>({
    defaultValues: {
      name: "",
      slug: "",
      startDate: "",
      endDate: "",
      status: "ACTIVE",
      isCurrent: false,
    },
  });

  const [loading, setLoading] =
    useState(true);

  const [description, setDescription] =
    useState("");

  const [banner, setBanner] =
    useState<File | null>(null);

  const [bannerPreview, setBannerPreview] =
    useState("");

  const [originalBanner, setOriginalBanner] =
    useState("");

  /* ============================================================
     LOAD FESTIVAL
  ============================================================ */

  useEffect(() => {
    if (!slug) {
      toast.error(
        "Festival slug is missing."
      );

      navigate("/festivals");

      return;
    }

    loadFestival();
  }, [slug]);

  const loadFestival = async () => {
    if (!slug) return;

    try {
      setLoading(true);

      const res = await api.get(
        `/festivals/${slug}`
      );

      const festival: Festival =
        res.data?.data?.festival ||
        res.data?.data;

      if (!festival) {
        throw new Error(
          "Festival not found."
        );
      }

      setValue(
        "name",
        festival.name || ""
      );

      setValue(
        "slug",
        festival.slug || ""
      );

      setValue(
        "startDate",
        festival.startDate
          ? festival.startDate.slice(0, 10)
          : ""
      );

      setValue(
        "endDate",
        festival.endDate
          ? festival.endDate.slice(0, 10)
          : ""
      );

      setValue(
        "status",
        festival.status || "ACTIVE"
      );

      setValue(
        "isCurrent",
        Boolean(
          festival.isCurrent
        )
      );

      setDescription(
        festival.description || ""
      );

      const bannerUrl =
        festival.banner?.url || "";

      setBannerPreview(
        bannerUrl
      );

      setOriginalBanner(
        bannerUrl
      );

    } catch (error: any) {
      console.error(
        "Load festival error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to load festival."
      );

      navigate("/festivals");

    } finally {
      setLoading(false);
    }
  };

  /* ============================================================
     SLUG
  ============================================================ */

  const generateSlug = (
    value: string
  ) => {
    const generatedSlug = value
      .toLowerCase()
      .trim()
      .replace(
        /[^a-z0-9 ]/g,
        ""
      )
      .replace(
        /\s+/g,
        "-"
      );

    setValue(
      "slug",
      generatedSlug
    );
  };

  /* ============================================================
     BANNER CHANGE
  ============================================================ */

  const bannerChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!e.target.files?.length) {
      return;
    }

    const file =
      e.target.files[0];

    setBanner(file);

    setBannerPreview(
      URL.createObjectURL(file)
    );
  };

  /* ============================================================
     REMOVE BANNER
  ============================================================ */

  const removeBanner = () => {
    setBanner(null);
    setBannerPreview("");
  };

  /* ============================================================
     SUBMIT
  ============================================================ */

  const submit = async (
    data: FestivalForm
  ) => {
    if (!slug) {
      toast.error(
        "Festival slug is missing."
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
        "startDate",
        data.startDate
      );

      formData.append(
        "endDate",
        data.endDate
      );

      formData.append(
        "status",
        data.status
      );

      formData.append(
        "isCurrent",
        String(
          data.isCurrent
        )
      );

      formData.append(
        "description",
        description
      );

      if (banner) {
        formData.append(
          "banner",
          banner
        );
      }

      if (
        originalBanner &&
        !bannerPreview &&
        !banner
      ) {
        formData.append(
          "removeBanner",
          "true"
        );
      }

      await api.put(
        `/festivals/${slug}`,
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      toast.success(
        "Festival updated successfully."
      );

      navigate("/festivals");

    } catch (error: any) {
      console.error(
        "Update festival error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to update festival."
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
          className="h-10 w-10 animate-spin text-emerald-600"
        />

      </div>
    );
  }

  /* ============================================================
     PAGE
  ============================================================ */

  return (
    <div>

      {/* Header */}

      <div className="mb-8">

        <h1 className="text-4xl font-bold">
          Edit Festival
        </h1>

        <p className="mt-2 text-slate-500">
          Update festival information.
        </p>

      </div>

      <form
        onSubmit={handleSubmit(
          submit
        )}
        className="space-y-8"
      >

        {/* ======================================================
            FESTIVAL INFORMATION
        ====================================================== */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Festival Information
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            {/* NAME */}

            <div>

              <label className="mb-2 block font-medium">
                Festival Name
              </label>

              <input
                {...register("name")}
                onChange={(e) => {
                  setValue(
                    "name",
                    e.target.value
                  );

                  generateSlug(
                    e.target.value
                  );
                }}
                className="h-12 w-full rounded-xl border px-4 outline-none focus:border-emerald-500"
                placeholder="Festival Name"
              />

            </div>

            {/* SLUG */}

            <div>

              <label className="mb-2 block font-medium">
                Slug
              </label>

              <input
                {...register("slug")}
                className="h-12 w-full rounded-xl border px-4 outline-none focus:border-emerald-500"
                placeholder="festival-slug"
              />

            </div>

            {/* START */}

            <div>

              <label className="mb-2 block font-medium">
                Start Date
              </label>

              <input
                type="date"
                {...register(
                  "startDate"
                )}
                className="h-12 w-full rounded-xl border px-4 outline-none focus:border-emerald-500"
              />

            </div>

            {/* END */}

            <div>

              <label className="mb-2 block font-medium">
                End Date
              </label>

              <input
                type="date"
                {...register(
                  "endDate"
                )}
                className="h-12 w-full rounded-xl border px-4 outline-none focus:border-emerald-500"
              />

            </div>

          </div>

        </div>

        {/* ======================================================
            DESCRIPTION
        ====================================================== */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Description
          </h2>

          <textarea
            value={description}
            onChange={(e) =>
              setDescription(
                e.target.value
              )
            }
            rows={7}
            placeholder="Festival description..."
            className="w-full rounded-xl border p-4 outline-none focus:border-emerald-500"
          />

        </div>

        {/* ======================================================
            BANNER
        ====================================================== */}

        <div className="rounded-3xl bg-white p-8 shadow-sm">

          <h2 className="mb-6 text-2xl font-semibold">
            Festival Banner
          </h2>

          {!bannerPreview ? (

            <label className="flex h-64 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 transition hover:border-emerald-600">

              <Upload
                size={40}
                className="text-slate-400"
              />

              <p className="mt-4 font-medium text-slate-600">
                Upload Banner
              </p>

              <p className="mt-1 text-sm text-slate-400">
                JPG, PNG or WebP
              </p>

              <input
                hidden
                type="file"
                accept="image/*"
                onChange={
                  bannerChange
                }
              />

            </label>

          ) : (

            <div className="relative">

              <img
                src={bannerPreview}
                alt="Festival Banner"
                className="h-72 w-full rounded-2xl object-cover"
              />

              <button
                type="button"
                onClick={
                  removeBanner
                }
                className="absolute right-4 top-4 rounded-full bg-red-600 p-2 text-white hover:bg-red-700"
              >
                <X size={16} />
              </button>

            </div>

          )}

        </div>

        {/* ======================================================
            SETTINGS
        ====================================================== */}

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
                {...register(
                  "status"
                )}
                className="h-12 w-full rounded-xl border px-4 outline-none focus:border-emerald-500"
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

              <label className="flex cursor-pointer items-center gap-3">

                <input
                  type="checkbox"
                  {...register(
                    "isCurrent"
                  )}
                  className="h-5 w-5 rounded"
                />

                <span className="font-medium">
                  Current Festival
                </span>

              </label>

            </div>

          </div>

        </div>

        {/* ======================================================
            ACTIONS
        ====================================================== */}

        <div className="flex justify-end gap-4">

          <button
            type="button"
            onClick={() =>
              navigate(
                "/festivals"
              )
            }
            className="rounded-xl border border-slate-300 px-8 py-3 font-medium hover:bg-slate-100"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2 rounded-xl bg-emerald-600 px-8 py-3 font-medium text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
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