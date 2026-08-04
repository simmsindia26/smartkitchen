import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface HeroSlide {
  _id: string;

  badge: string;

  title: string;

  subtitle: string;

  image: {
    url: string;
  };

  order: number;

  active: boolean;
}

const HeroSlides = () => {
  const [slides, setSlides] = useState<
    HeroSlide[]
  >([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadSlides();
  }, []);

  const loadSlides = async () => {
    try {
      setLoading(true);

      const res = await api.get(
        "/hero/admin"
      );

      setSlides(res.data.data || []);
    } catch {
      toast.error(
        "Unable to load hero slides."
      );
    } finally {
      setLoading(false);
    }
  };

  const deleteSlide = async (
    id: string
  ) => {
    if (
      !window.confirm(
        "Delete this slide?"
      )
    )
      return;

    try {
      await api.delete(`/hero/${id}`);

      toast.success(
        "Slide deleted successfully."
      );

      loadSlides();
    } catch {
      toast.error(
        "Unable to delete slide."
      );
    }
  };

  return (
    <div className="space-y-8">

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            Hero Slides
          </h1>

          <p className="mt-2 text-slate-500">
            Manage homepage hero slider.
          </p>

        </div>

        <div className="flex gap-3">

          <button
            onClick={loadSlides}
            className="flex items-center gap-2 rounded-xl border px-5 py-3 hover:bg-slate-100"
          >
            <RefreshCw size={18} />

            Refresh

          </button>

          <Link
            to="/hero/add"
            className="flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-white"
          >
            <Plus size={18} />

            Add Slide

          </Link>

        </div>

      </div>

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="p-4 text-left">
                Image
              </th>

              <th className="p-4 text-left">
                Title
              </th>

              <th className="p-4 text-left">
                Badge
              </th>

              <th className="p-4 text-center">
                Order
              </th>

              <th className="p-4 text-center">
                Status
              </th>

              <th className="p-4 text-center">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {slides.map((slide) => (

              <tr
                key={slide._id}
                className="border-t hover:bg-slate-50"
              >

                <td className="p-4">

                  <img
                    src={slide.image.url}
                    alt={slide.title}
                    className="h-24 w-40 rounded-xl border object-cover"
                  />

                </td>

                <td className="p-4">

                  <h3 className="font-semibold">
                    {slide.title}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {slide.subtitle}
                  </p>

                </td>

                <td className="p-4">

                  {slide.badge}

                </td>

                <td className="p-4 text-center">

                  {slide.order}

                </td>

                <td className="p-4 text-center">

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      slide.active
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >

                    {slide.active
                      ? "ACTIVE"
                      : "INACTIVE"}

                  </span>

                </td>

                <td className="p-4">

                  <div className="flex justify-center gap-2">

                    <Link
                      to={`/hero/edit/${slide._id}`}
                      className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                    >
                      <Pencil size={18} />
                    </Link>

                    <button
                      onClick={() =>
                        deleteSlide(
                          slide._id
                        )
                      }
                      className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>

                </td>

              </tr>

            ))}

            {!loading &&
              slides.length === 0 && (

              <tr>

                <td
                  colSpan={6}
                  className="p-10 text-center text-slate-500"
                >
                  No Hero Slides Found
                </td>

              </tr>

            )}

            {loading && (

              <tr>

                <td
                  colSpan={6}
                  className="p-10 text-center"
                >
                  Loading...
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default HeroSlides;