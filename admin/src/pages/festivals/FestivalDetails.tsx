import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Calendar,
  ArrowLeft,
  Pencil,
  Tag,
  Package,
  Star,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface Product {
  _id: string;
  name: string;
}

interface Festival {
  _id: string;
  name: string;
  slug: string;
  logo: string;
  banner: string;
  shortDescription: string;
  description: string;
  featured: boolean;
  status: string;
  seoTitle: string;
  seoDescription: string;
  startDate: string;
  endDate: string;
  products: Product[];
}

const FestivalDetails = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [festival, setFestival] =
    useState<Festival | null>(null);

  useEffect(() => {
    loadFestival();
  }, []);

  const loadFestival = async () => {
    try {
      const res = await api.get(`/festivals/${id}`);

      setFestival(res.data.data);
    } catch {
      toast.error("Unable to load festival.");

      navigate("/festivals");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">

        <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent"/>

      </div>
    );
  }

  if (!festival) return null;
    return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-4">

          <button
            onClick={() => navigate("/festivals")}
            className="rounded-xl border p-3 hover:bg-slate-100"
          >
            <ArrowLeft size={20} />
          </button>

          <div>

            <h1 className="text-4xl font-bold">
              {festival.name}
            </h1>

            <p className="mt-2 text-slate-500">
              Festival Details
            </p>

          </div>

        </div>

        <button
          onClick={() =>
            navigate(`/festivals/edit/${festival._id}`)
          }
          className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-white hover:bg-emerald-700"
        >
          <Pencil size={18} />
          Edit Festival
        </button>

      </div>

      {/* Banner */}

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

        {festival.banner && (
          <img
            src={festival.banner}
            className="h-80 w-full object-cover"
          />
        )}

      </div>

      <div className="grid gap-8 lg:grid-cols-3">

        {/* Left */}

        <div className="space-y-8 lg:col-span-2">

          {/* Basic */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h2 className="mb-6 text-2xl font-semibold">
              Information
            </h2>

            <div className="grid gap-6 md:grid-cols-2">

              <div>

                <p className="mb-1 text-sm text-slate-500">
                  Festival Name
                </p>

                <h4 className="text-lg font-semibold">
                  {festival.name}
                </h4>

              </div>

              <div>

                <p className="mb-1 text-sm text-slate-500">
                  Slug
                </p>

                <h4 className="font-medium">
                  {festival.slug}
                </h4>

              </div>

              <div>

                <p className="mb-1 text-sm text-slate-500">
                  Start Date
                </p>

                <h4 className="flex items-center gap-2">

                  <Calendar size={18} />

                  {new Date(
                    festival.startDate
                  ).toLocaleDateString()}

                </h4>

              </div>

              <div>

                <p className="mb-1 text-sm text-slate-500">
                  End Date
                </p>

                <h4 className="flex items-center gap-2">

                  <Calendar size={18} />

                  {new Date(
                    festival.endDate
                  ).toLocaleDateString()}

                </h4>

              </div>

            </div>

          </div>

          {/* Description */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h2 className="mb-5 text-2xl font-semibold">
              Short Description
            </h2>

            <p className="leading-8 text-slate-600">
              {festival.shortDescription}
            </p>

            <hr className="my-8" />

            <h2 className="mb-5 text-2xl font-semibold">
              Full Description
            </h2>

            <div
              className="prose max-w-none"
              dangerouslySetInnerHTML={{
                __html: festival.description,
              }}
            />

          </div>

        </div>

        {/* Right */}

        <div className="space-y-8">
                      {/* Logo */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h2 className="mb-6 text-xl font-semibold">
              Festival Logo
            </h2>

            {festival.logo ? (
              <img
                src={festival.logo}
                alt={festival.name}
                className="mx-auto h-44 w-44 rounded-2xl border object-cover"
              />
            ) : (
              <div className="rounded-xl border border-dashed p-10 text-center text-slate-500">
                No Logo Available
              </div>
            )}

          </div>

          {/* Status */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h2 className="mb-6 text-xl font-semibold">
              Festival Status
            </h2>

            <div className="space-y-5">

              <div className="flex items-center justify-between">

                <span className="text-slate-500">
                  Status
                </span>

                <span
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    festival.status === "ACTIVE"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {festival.status}
                </span>

              </div>

              <div className="flex items-center justify-between">

                <span className="flex items-center gap-2 text-slate-500">

                  <Star size={18} />

                  Featured

                </span>

                <span
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    festival.featured
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {festival.featured ? "YES" : "NO"}
                </span>

              </div>

            </div>

          </div>

          {/* Products */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h2 className="mb-6 flex items-center gap-2 text-xl font-semibold">

              <Package size={20} />

              Related Products

            </h2>

            <div className="space-y-3">

              {festival.products?.length ? (
                festival.products.map((product) => (

                  <div
                    key={product._id}
                    className="flex items-center gap-3 rounded-xl border p-3"
                  >

                    <Tag
                      size={18}
                      className="text-emerald-600"
                    />

                    <span>{product.name}</span>

                  </div>

                ))
              ) : (
                <div className="rounded-xl border border-dashed p-6 text-center text-slate-500">
                  No Products Linked
                </div>
              )}

            </div>

          </div>

          {/* SEO */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <h2 className="mb-6 text-xl font-semibold">
              SEO Information
            </h2>

            <div className="space-y-6">

              <div>

                <p className="mb-2 text-sm text-slate-500">
                  SEO Title
                </p>

                <p className="font-medium">
                  {festival.seoTitle || "-"}
                </p>

              </div>

              <div>

                <p className="mb-2 text-sm text-slate-500">
                  SEO Description
                </p>

                <p className="leading-7 text-slate-600">
                  {festival.seoDescription || "-"}
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default FestivalDetails;