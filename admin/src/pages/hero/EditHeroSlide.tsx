import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

import api from "../../services/api";

const EditHeroSlide = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [image, setImage] =
    useState<File | null>(null);

  const [preview, setPreview] =
    useState("");

  const [form, setForm] = useState({
    badge: "",
    title: "",
    subtitle: "",
    description: "",

    primaryButtonText: "",
    primaryButtonLink: "",

    secondaryButtonText: "",
    secondaryButtonLink: "",

    order: 0,

    active: true,
  });

  useEffect(() => {
    loadSlide();
  }, []);

  const loadSlide = async () => {
    try {
      const res = await api.get(
        `/hero/admin/${id}`
      );

      const slide = res.data.data;

      setForm({
        badge: slide.badge,
        title: slide.title,
        subtitle: slide.subtitle,
        description: slide.description,

        primaryButtonText:
          slide.primaryButton.text,

        primaryButtonLink:
          slide.primaryButton.link,

        secondaryButtonText:
          slide.secondaryButton.text,

        secondaryButtonLink:
          slide.secondaryButton.link,

        order: slide.order,

        active: slide.active,
      });

      setPreview(slide.image.url);
    } catch {
      toast.error(
        "Unable to load slide."
      );

      navigate("/hero");
    } finally {
      setLoading(false);
    }
  };

  const submit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      setSaving(true);

      const data = new FormData();

      if (image) {
        data.append("image", image);
      }

      Object.entries(form).forEach(
        ([key, value]) =>
          data.append(
            key,
            String(value)
          )
      );

      await api.put(
        `/hero/${id}`,
        data
      );

      toast.success(
        "Hero slide updated successfully."
      );

      navigate("/hero");
    } catch {
      toast.error(
        "Unable to update slide."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl">

      <div className="mb-10">

        <h1 className="text-4xl font-bold">
          Edit Hero Slide
        </h1>

        <p className="mt-2 text-slate-500">
          Update hero slide.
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

              Active

            </label>

          </div>

          <button
            disabled={saving}
            className="w-full rounded-xl bg-slate-900 py-4 font-semibold text-white"
          >
            {saving
              ? "Updating..."
              : "Update Hero Slide"}
          </button>

        </div>

      </form>

    </div>
  );
};

export default EditHeroSlide;