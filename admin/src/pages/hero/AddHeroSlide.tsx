import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import api from "../../services/api";

const AddHeroSlide = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [preview, setPreview] =
    useState("");

  const [image, setImage] =
    useState<File | null>(null);

  const [form, setForm] = useState({
    badge: "",
    title: "",
    subtitle: "",
    description: "",

    primaryButtonText: "",
    primaryButtonLink: "/shop",

    secondaryButtonText: "",
    secondaryButtonLink: "/about",

    order: 0,

    active: true,
  });

  const submit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (!image) {
      toast.error(
        "Please select an image."
      );

      return;
    }

    try {
      setLoading(true);

      const data = new FormData();

      data.append("image", image);

      Object.entries(form).forEach(
        ([key, value]) =>
          data.append(
            key,
            String(value)
          )
      );

      await api.post("/hero", data);

      toast.success(
        "Hero Slide Created"
      );

      navigate("/hero");
    } catch {
      toast.error(
        "Unable to create slide."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl">

      <div className="mb-10">

        <h1 className="text-4xl font-bold">

          Add Hero Slide

        </h1>

        <p className="mt-2 text-slate-500">

          Create a new homepage hero slide.

        </p>

      </div>

      <form
        onSubmit={submit}
        className="grid gap-8 lg:grid-cols-3"
      >

        {/* Left */}

        <div className="space-y-6 lg:col-span-2">

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="grid gap-6">

              <div>

                <label className="mb-2 block font-semibold">

                  Badge

                </label>

                <input
                  value={form.badge}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      badge:
                        e.target.value,
                    })
                  }
                  className="w-full rounded-xl border p-3"
                />

              </div>

              <div>

                <label className="mb-2 block font-semibold">

                  Title

                </label>

                <input
                  required
                  value={form.title}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      title:
                        e.target.value,
                    })
                  }
                  className="w-full rounded-xl border p-3"
                />

              </div>

              <div>

                <label className="mb-2 block font-semibold">

                  Subtitle

                </label>

                <input
                  value={form.subtitle}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      subtitle:
                        e.target.value,
                    })
                  }
                  className="w-full rounded-xl border p-3"
                />

              </div>

              <div>

                <label className="mb-2 block font-semibold">

                  Description

                </label>

                <textarea
                  rows={5}
                  value={
                    form.description
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      description:
                        e.target.value,
                    })
                  }
                  className="w-full rounded-xl border p-3"
                />

              </div>

            </div>

          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h2 className="mb-6 text-xl font-bold">

              Primary Button

            </h2>

            <div className="grid gap-5 md:grid-cols-2">

              <input
                placeholder="Button Text"
                value={
                  form.primaryButtonText
                }
                onChange={(e) =>
                  setForm({
                    ...form,
                    primaryButtonText:
                      e.target.value,
                  })
                }
                className="rounded-xl border p-3"
              />

              <input
                placeholder="/shop"
                value={
                  form.primaryButtonLink
                }
                onChange={(e) =>
                  setForm({
                    ...form,
                    primaryButtonLink:
                      e.target.value,
                  })
                }
                className="rounded-xl border p-3"
              />

            </div>

          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h2 className="mb-6 text-xl font-bold">

              Secondary Button

            </h2>

            <div className="grid gap-5 md:grid-cols-2">

              <input
                placeholder="Button Text"
                value={
                  form.secondaryButtonText
                }
                onChange={(e) =>
                  setForm({
                    ...form,
                    secondaryButtonText:
                      e.target.value,
                  })
                }
                className="rounded-xl border p-3"
              />

              <input
                placeholder="/about"
                value={
                  form.secondaryButtonLink
                }
                onChange={(e) =>
                  setForm({
                    ...form,
                    secondaryButtonLink:
                      e.target.value,
                  })
                }
                className="rounded-xl border p-3"
              />

            </div>

          </div>

        </div>

        {/* Right */}

        <div className="space-y-6">

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <label className="mb-3 block font-semibold">

              Hero Image

            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                if (
                  !e.target.files?.length
                )
                  return;

                setImage(
                  e.target.files[0]
                );

                setPreview(
                  URL.createObjectURL(
                    e.target.files[0]
                  )
                );
              }}
            />

            {preview && (

              <img
                src={preview}
                className="mt-6 h-64 w-full rounded-xl border object-cover"
              />

            )}

          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <label className="mb-2 block font-semibold">

              Display Order

            </label>

            <input
              type="number"
              value={form.order}
              onChange={(e) =>
                setForm({
                  ...form,
                  order: Number(
                    e.target.value
                  ),
                })
              }
              className="w-full rounded-xl border p-3"
            />

            <label className="mt-6 flex items-center gap-3">

              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) =>
                  setForm({
                    ...form,
                    active:
                      e.target.checked,
                  })
                }
              />

              Active Slide

            </label>

          </div>

          <button
            disabled={loading}
            className="w-full rounded-xl bg-slate-900 py-4 font-semibold text-white"
          >

            {loading
              ? "Saving..."
              : "Create Hero Slide"}

          </button>

        </div>

      </form>

    </div>
  );
};

export default AddHeroSlide;