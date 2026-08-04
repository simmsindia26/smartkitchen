import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Loader2, Upload, X } from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";
import TiptapEditor from "../../components/editor/TiptapEditor";

interface EventForm {
  title: string;
  slug: string;
  date: string;
  location: string;
  organizer: string;
  featured: boolean;
  status: "UPCOMING" | "COMPLETED";
}

const AddEvent = () => {

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    formState: {
      isSubmitting,
    },
  } = useForm<EventForm>({
    defaultValues: {
      featured: false,
      status: "UPCOMING",
      organizer: "Beyond Waste",
    },
  });

  const [description, setDescription] =
    useState("");

  const [banner, setBanner] =
    useState<File | null>(null);

  const [bannerPreview, setBannerPreview] =
    useState("");

  const [gallery, setGallery] =
    useState<File[]>([]);

  const [galleryPreview, setGalleryPreview] =
    useState<string[]>([]);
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

const bannerChange = (
  e: React.ChangeEvent<HTMLInputElement>
) => {

  if (!e.target.files?.length)
    return;

  const file =
    e.target.files[0];

  setBanner(file);

  setBannerPreview(
    URL.createObjectURL(file)
  );

};

const removeBanner = () => {

  setBanner(null);

  setBannerPreview("");

};

const galleryChange = (
  e: React.ChangeEvent<HTMLInputElement>
) => {

  if (!e.target.files?.length)
    return;

  const files =
    Array.from(
      e.target.files
    );

  setGallery(files);

  setGalleryPreview(
    files.map((file) =>
      URL.createObjectURL(file)
    )
  );

};

const removeGalleryImage = (
  index: number
) => {

  setGallery((prev) =>
    prev.filter(
      (_, i) =>
        i !== index
    )
  );

  setGalleryPreview((prev) =>
    prev.filter(
      (_, i) =>
        i !== index
    )
  );

};

const submit = async (
  data: EventForm
) => {

  try {

    const formData =
      new FormData();

    formData.append(
      "title",
      data.title
    );

    formData.append(
      "description",
      description
    );

    formData.append(
      "date",
      data.date
    );

    formData.append(
      "location",
      data.location
    );

    formData.append(
      "organizer",
      data.organizer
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

    if (banner) {

      formData.append(
        "banner",
        banner
      );

    }

    gallery.forEach(
      (image) => {

        formData.append(
          "gallery",
          image
        );

      }
    );

    await api.post(
      "/events",
      formData
    );

    toast.success(
      "Event created successfully."
    );

    navigate(
      "/events"
    );

  } catch (err: any) {

    console.log(err);

    toast.error(
      err.response?.data
        ?.message ||
      "Unable to create event."
    );

  }

};

return (

<div>

<form onSubmit={handleSubmit(submit)} className="space-y-8">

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
          setValue(
            "title",
            e.target.value
          );
        }}
        className="h-12 w-full rounded-xl border px-4"
        placeholder="World Environment Day"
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
        Event Date
      </label>

      <input
        type="date"
        {...register("date")}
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

    <div className="md:col-span-2">

      <label className="mb-2 block font-medium">
        Location
      </label>

      <input
        {...register("location")}
        className="h-12 w-full rounded-xl border px-4"
      />

    </div>

  </div>

</div>

{/* Banner */}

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

{/* Gallery */}

<div className="rounded-3xl bg-white p-8 shadow-sm">

  <h2 className="mb-6 text-2xl font-semibold">
    Event Gallery
  </h2>

  <label className="flex h-56 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 hover:border-emerald-600">

    <Upload size={42} />

    <p className="mt-4 text-slate-500">
      Upload Gallery Images
    </p>

    <input
      hidden
      multiple
      type="file"
      accept="image/*"
      onChange={galleryChange}
    />

  </label>

  {galleryPreview.length > 0 && (

    <div className="mt-8 grid gap-5 md:grid-cols-3 lg:grid-cols-4">

      {galleryPreview.map(
        (image, index) => (

          <div
            key={index}
            className="relative"
          >

            <img
              src={image}
              className="h-40 w-full rounded-xl object-cover"
            />

            <button
              type="button"
              onClick={() =>
                removeGalleryImage(
                  index
                )
              }
              className="absolute right-2 top-2 rounded-full bg-red-600 p-2 text-white"
            >
              <X size={14} />
            </button>

          </div>

        )
      )}

    </div>

  )}

</div>

{/* Description */}

<div className="rounded-3xl bg-white p-8 shadow-sm">

  <h2 className="mb-6 text-2xl font-semibold">
    Description
  </h2>

  <TiptapEditor
    value={description}
    onChange={setDescription}
  />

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

        <option value="UPCOMING">
          UPCOMING
        </option>

        <option value="COMPLETED">
          COMPLETED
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

    Create Event

  </button>

</div>

</form>

</div>
  );
};

export default AddEvent;