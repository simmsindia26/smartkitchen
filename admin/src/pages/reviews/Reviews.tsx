import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  RefreshCw,
  Eye,
  CheckCircle2,
  XCircle,
  Star,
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
  };

  product: {
    _id: string;
    name: string;
    images: {
      url: string;
    }[];
  };
}

const Reviews = () => {
  const [reviews, setReviews] =
    useState<Review[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");


  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    try {
      setLoading(true);

      const res = await api.get("/reviews");

      setReviews(res.data.data || []);
    } catch {
      toast.error("Unable to load reviews.");
    } finally {
      setLoading(false);
    }
  };


const filteredReviews = reviews.filter((review) => {
  const keyword = search.toLowerCase();

  return (
    `${review.user.firstName} ${review.user.lastName}`
      .toLowerCase()
      .includes(keyword) ||
    review.product.name
      .toLowerCase()
      .includes(keyword) ||
    review.review
      .toLowerCase()
      .includes(keyword)
  );
});

  return (
    <div className="space-y-8">

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">
            Reviews
          </h1>

          <p className="mt-2 text-slate-500">
            Manage customer product reviews.
          </p>

        </div>

        <button
          onClick={loadReviews}
          className="flex items-center gap-2 rounded-xl border px-5 py-3 hover:bg-slate-100"
        >
          <RefreshCw size={18} />

          Refresh

        </button>

      </div>

      <div className="grid gap-4 lg:grid-cols-4">

        <div className="relative lg:col-span-3">

          <Search
            size={18}
            className="absolute left-4 top-3.5 text-slate-400"
          />

          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search customer, product or review..."
            className="h-12 w-full rounded-xl border pl-11 pr-4"
          />

        </div>


      </div>

      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="p-4 text-left">
                Product
              </th>

              <th className="p-4 text-left">
                Customer
              </th>

              <th className="p-4 text-center">
                Rating
              </th>

              <th className="p-4 text-left">
                Review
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
                        {filteredReviews.map((review) => (

              <tr
                key={review._id}
                className="border-t hover:bg-slate-50"
              >

                <td className="p-4">

                  <div className="flex items-center gap-4">

                    <img
  src={
    review.product.images?.[0]?.url ||
    "https://placehold.co/80x80"
  }
  />

                    <div>

                      <h4 className="font-semibold">
                        {review.product.name}
                      </h4>

                    </div>

                  </div>

                </td>

                <td className="p-4">

                  <div className="flex items-center gap-3">

<div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">
  {review.user.firstName.charAt(0)}
</div>
                    <div>

                      <h4 className="font-semibold">
{review.user.firstName} {review.user.lastName}                      </h4>

                      <p className="text-sm text-slate-500">
                        {new Date(
                          review.createdAt
                        ).toLocaleDateString()}
                      </p>

                    </div>

                  </div>

                </td>

                <td className="p-4">

                  <div className="flex justify-center gap-1">

                    {Array.from({
                      length: review.rating,
                    }).map((_, index) => (

                      <Star
                        key={index}
                        size={18}
                        className="fill-yellow-400 text-yellow-400"
                      />

                    ))}

                  </div>

                </td>

                <td className="p-4">

                  <p className="line-clamp-3 text-sm leading-6 text-slate-600">
  {review.review}
</p>

                </td>

  

                <td className="p-4">

                  <div className="flex justify-center gap-2">

                    

                  
                  <Link
  to={`/reviews/${review._id}`}
  className="rounded-lg bg-slate-100 p-2 hover:bg-slate-200"
>
  <Eye size={18} />
</Link>

                  </div>

                </td>

              </tr>

            ))}

            {!loading &&
              filteredReviews.length === 0 && (

              <tr>

                <td
                  colSpan={6}
                  className="p-10 text-center text-slate-500"
                >
                  No Reviews Found
                </td>

              </tr>

            )}

            {loading && (

              <tr>

                <td
                  colSpan={6}
                  className="p-10 text-center"
                >
                  Loading Reviews...
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default Reviews;