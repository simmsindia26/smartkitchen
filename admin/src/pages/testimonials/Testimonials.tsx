import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface Testimonial {
  _id: string;
  name: string;
  designation: string;
  company: string;
  image: string;
  rating: number;
  message: string;
  status: string;
  featured: boolean;
}

const Testimonials = () => {
  const [testimonials, setTestimonials] =
    useState<Testimonial[]>([]);

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] =
    useState(false);

  const [editing, setEditing] =
    useState<Testimonial | null>(null);

  const [name, setName] = useState("");

  const [designation, setDesignation] =
    useState("");

  const [company, setCompany] =
    useState("");

  const [message, setMessage] =
    useState("");

  const [rating, setRating] =
    useState(5);

  const [featured, setFeatured] =
    useState(false);

  const [status, setStatus] =
    useState("ACTIVE");

  const [image, setImage] =
    useState<File | null>(null);

  const [existingImage, setExistingImage] =
    useState("");

  useEffect(() => {
    loadTestimonials();
  }, []);

  const loadTestimonials = async () => {
    try {
      const res = await api.get(
        "/testimonials"
      );

      setTestimonials(res.data.data || []);
    } catch {
      toast.error(
        "Unable to load testimonials."
      );
    }
  };

  const resetForm = () => {
    setEditing(null);

    setName("");

    setDesignation("");

    setCompany("");

    setMessage("");

    setRating(5);

    setFeatured(false);

    setStatus("ACTIVE");

    setImage(null);

    setExistingImage("");

    setShowModal(false);
  };

  const saveTestimonial = async () => {
    try {
      const formData = new FormData();

      formData.append("name", name);
      formData.append(
        "designation",
        designation
      );
      formData.append("company", company);
      formData.append("message", message);
      formData.append(
        "rating",
        String(rating)
      );
      formData.append(
        "featured",
        String(featured)
      );
      formData.append("status", status);

      if (image) {
        formData.append("image", image);
      }

      if (editing) {
        await api.put(
          `/testimonials/${editing._id}`,
          formData
        );

        toast.success(
          "Testimonial updated."
        );
      } else {
        await api.post(
          "/testimonials",
          formData
        );

        toast.success(
          "Testimonial created."
        );
      }

      resetForm();

      loadTestimonials();
    } catch {
      toast.error("Operation failed.");
    }
  };

  const editTestimonial = (
    testimonial: Testimonial
  ) => {
    setEditing(testimonial);

    setName(testimonial.name);

    setDesignation(
      testimonial.designation
    );

    setCompany(testimonial.company);

    setMessage(testimonial.message);

    setRating(testimonial.rating);

    setFeatured(testimonial.featured);

    setStatus(testimonial.status);

    setExistingImage(
      testimonial.image
    );

    setShowModal(true);
  };

  const deleteTestimonial = async (
    id: string
  ) => {
    if (
      !window.confirm(
        "Delete testimonial?"
      )
    )
      return;

    try {
      await api.delete(
        `/testimonials/${id}`
      );

      toast.success(
        "Testimonial deleted."
      );

      loadTestimonials();
    } catch {
      toast.error(
        "Unable to delete testimonial."
      );
    }
  };

  const filtered = testimonials.filter(
    (item) =>
      item.name
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            Testimonials
          </h1>

          <p className="mt-2 text-slate-500">
            Manage customer testimonials.
          </p>

        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-white"
        >
          <Plus size={18} />
          Add Testimonial
        </button>

      </div>

      <div className="relative">

        <Search
          size={18}
          className="absolute left-4 top-3.5 text-slate-400"
        />

        <input
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          placeholder="Search testimonial..."
          className="h-12 w-full rounded-xl border pl-11 pr-4"
        />

      </div>

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="p-4 text-left">
                Customer
              </th>

              <th className="p-4 text-left">
                Company
              </th>

              <th className="p-4 text-center">
                Rating
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>
                        {filtered.map((testimonial) => (

              <tr
                key={testimonial._id}
                className="border-t"
              >

                <td className="p-4">

                  <div className="flex items-center gap-4">

                    <img
                      src={testimonial.image}
                      className="h-14 w-14 rounded-full object-cover"
                    />

                    <div>

                      <h4 className="font-semibold">
                        {testimonial.name}
                      </h4>

                      <p className="text-sm text-slate-500">
                        {testimonial.designation}
                      </p>

                    </div>

                  </div>

                </td>

                <td className="p-4">
                  {testimonial.company}
                </td>

                <td className="p-4 text-center">

                  <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-700">
                    ⭐ {testimonial.rating}/5
                  </span>

                </td>

                <td className="p-4">

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      testimonial.status === "ACTIVE"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {testimonial.status}
                  </span>

                </td>

                <td className="p-4">

                  <div className="flex justify-center gap-3">

                    <button
                      onClick={() =>
                        editTestimonial(testimonial)
                      }
                    >
                      <Pencil
                        size={18}
                        className="text-blue-600"
                      />
                    </button>

                    <button
                      onClick={() =>
                        deleteTestimonial(testimonial._id)
                      }
                    >
                      <Trash2
                        size={18}
                        className="text-red-600"
                      />
                    </button>

                  </div>

                </td>

              </tr>

            ))}

            {!filtered.length && (

              <tr>

                <td
                  colSpan={5}
                  className="p-10 text-center text-slate-500"
                >
                  No Testimonials Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

      {/* Modal */}

      {showModal && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-8 shadow-xl">

            <h2 className="mb-6 text-2xl font-semibold">

              {editing
                ? "Edit Testimonial"
                : "Add Testimonial"}

            </h2>

            <div className="space-y-6">

              <div className="grid gap-6 md:grid-cols-2">

                <div>

                  <label className="mb-2 block font-medium">
                    Customer Name
                  </label>

                  <input
                    value={name}
                    onChange={(e) =>
                      setName(e.target.value)
                    }
                    className="h-12 w-full rounded-xl border px-4"
                  />

                </div>

                <div>

                  <label className="mb-2 block font-medium">
                    Designation
                  </label>

                  <input
                    value={designation}
                    onChange={(e) =>
                      setDesignation(
                        e.target.value
                      )
                    }
                    className="h-12 w-full rounded-xl border px-4"
                  />

                </div>

              </div>

              <div>

                <label className="mb-2 block font-medium">
                  Company
                </label>

                <input
                  value={company}
                  onChange={(e) =>
                    setCompany(e.target.value)
                  }
                  className="h-12 w-full rounded-xl border px-4"
                />

              </div>

              <div>

                <label className="mb-2 block font-medium">
                  Testimonial
                </label>

                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) =>
                    setMessage(e.target.value)
                  }
                  className="w-full rounded-xl border p-4"
                />

              </div>

              <div>

                <label className="mb-2 block font-medium">
                  Customer Image
                </label>

                {existingImage && !image && (

                  <img
                    src={existingImage}
                    className="mb-4 h-24 w-24 rounded-full object-cover"
                  />

                )}

                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setImage(
                      e.target.files?.[0] || null
                    )
                  }
                />

                {image && (

                  <img
                    src={URL.createObjectURL(image)}
                    className="mt-4 h-24 w-24 rounded-full object-cover"
                  />

                )}

              </div>
                            <div className="grid gap-6 md:grid-cols-3">

                <div>

                  <label className="mb-2 block font-medium">
                    Rating
                  </label>

                  <select
                    value={rating}
                    onChange={(e) =>
                      setRating(Number(e.target.value))
                    }
                    className="h-12 w-full rounded-xl border px-4"
                  >
                    <option value={5}>5 Stars</option>
                    <option value={4}>4 Stars</option>
                    <option value={3}>3 Stars</option>
                    <option value={2}>2 Stars</option>
                    <option value={1}>1 Star</option>
                  </select>

                </div>

                <div>

                  <label className="mb-2 block font-medium">
                    Status
                  </label>

                  <select
                    value={status}
                    onChange={(e) =>
                      setStatus(e.target.value)
                    }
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
                      checked={featured}
                      onChange={(e) =>
                        setFeatured(e.target.checked)
                      }
                    />

                    Featured

                  </label>

                </div>

              </div>

            </div>

            <div className="mt-8 flex justify-end gap-4">

              <button
                onClick={resetForm}
                className="rounded-xl border border-slate-300 px-6 py-3 hover:bg-slate-100"
              >
                Cancel
              </button>

              <button
                onClick={saveTestimonial}
                className="rounded-xl bg-emerald-600 px-6 py-3 text-white hover:bg-emerald-700"
              >
                {editing
                  ? "Update Testimonial"
                  : "Create Testimonial"}
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default Testimonials;