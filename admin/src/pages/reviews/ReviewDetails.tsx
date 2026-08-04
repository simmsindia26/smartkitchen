import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  User,
  Package,
  Calendar,
} from "lucide-react";
import { toast } from "sonner";

import api from "../../services/api";

interface Review {
  _id: string;

  rating: number;

  review: string;

  createdAt: string;

  user: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
  };

  product: {
    _id: string;
    name: string;
    sku: string;
    slug: string;
    images: {
      url: string;
    }[];
  };
}

const ReviewDetails = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(true);

  const [review, setReview] =
    useState<Review | null>(null);

  useEffect(() => {
    loadReview();
  }, []);

  const loadReview = async () => {
    try {
      setLoading(true);

      const res = await api.get(
        `/reviews/${id}/details`
      );

      setReview(res.data.data);
    } catch {
      toast.error("Unable to load review.");

      navigate("/reviews");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">

        Loading...

      </div>
    );
  }

  if (!review) return null;

  return (
    <div className="space-y-8">

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-4">

          <button
            onClick={() =>
              navigate("/reviews")
            }
            className="rounded-xl border p-3 hover:bg-slate-100"
          >
            <ArrowLeft size={20} />
          </button>

          <div>

            <h1 className="text-4xl font-bold">
              Review Details
            </h1>

            <p className="mt-2 text-slate-500">
              Review submitted by customer
            </p>

          </div>

        </div>

        <div className="flex gap-3">


        </div>

      </div>

      <div className="grid gap-8 lg:grid-cols-3">
                {/* Left Side */}

        <div className="space-y-8 lg:col-span-2">

          {/* Review */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center justify-between">

              <div>

                <h2 className="text-2xl font-semibold">
                  Customer Review
                </h2>

                <p className="mt-2 text-slate-500">
                  Submitted on{" "}
                  {new Date(
                    review.createdAt
                  ).toLocaleDateString()}
                </p>

              </div>

             

            </div>

            <div className="mb-6 flex gap-1">

              {Array.from({
                length: review.rating,
              }).map((_, index) => (

                <Star
                  key={index}
                  size={22}
                  className="fill-yellow-400 text-yellow-400"
                />

              ))}

            </div>

            <p className="leading-8 text-slate-600">
              {review.review}
            </p>

          </div>

        </div>

        {/* Right Side */}

        <div className="space-y-8">

          {/* Customer */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center gap-2">

              <User size={22} />

              <h2 className="text-xl font-semibold">
                Customer
              </h2>

            </div>

           

          </div>

          {/* Product */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center gap-2">

              <Package size={22} />

              <h2 className="text-xl font-semibold">
                Product
              </h2>

            </div>

            <img
    src={
        review.product.images?.[0]?.url ||
        "https://placehold.co/600x600"
    }
    className="h-56 w-full rounded-2xl border object-cover"
/>

            <h3 className="mt-5 text-xl font-semibold">
              {review.product.name}
            </h3>

            <p className="mt-2 text-slate-500">
              SKU : {review.product.sku}
            </p>

            <Link
              to={`/products/edit/${review.product._id}`}
              className="mt-6 inline-flex rounded-xl bg-slate-900 px-5 py-3 text-white"
            >
              View Product
            </Link>

          </div>

          {/* Timeline */}

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center gap-2">

              <Calendar size={22} />

              <h2 className="text-xl font-semibold">
                Timeline
              </h2>

            </div>

            <div className="relative border-l-2 border-emerald-500 pl-6">

              <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-emerald-500"></span>

              <h4 className="font-semibold">
                Review Submitted
              </h4>

              <p className="text-sm text-slate-500">
                {new Date(
                  review.createdAt
                ).toLocaleString()}
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default ReviewDetails;