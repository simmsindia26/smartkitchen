import { useEffect, useState } from "react";
import {
  FiStar,
  FiMessageCircle,
  FiSun,
} from "react-icons/fi";
import api from "../../services/api";

interface Review {
  _id: string;
  rating: number;
  review: string;
  createdAt: string;

  user: {
    firstName: string;
    lastName: string;
    profileImage?: string;
  };
}

interface Props {
  productId: string;
}

const ProductReviews = ({ productId }: Props) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, [productId]);

  const fetchReviews = async () => {
    try {
      setLoading(true);

      const res = await api.get(`/reviews/${productId}`);

      setReviews(res.data.data || []);
    } catch (error) {
      console.error(
        "Failed to fetch reviews:",
        error
      );

      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  /* =========================================
     LOADING STATE
  ========================================== */

  if (loading) {
    return (
      <section className="mt-14 border-t border-white/10 pt-10 md:mt-16 md:pt-12">
        <div className="mx-auto max-w-5xl">

          {/* Header */}
          <div className="mb-8">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#71805B]">
              <FiSun className="h-4 w-4 text-[#C6A548]" />
              Customer Feedback
            </div>

            <h2
              className="text-2xl font-bold text-white sm:text-3xl"
              style={{
                fontFamily: "Playfair Display, serif",
              }}
            >
              Customer Reviews
            </h2>
          </div>

          {/* Loading Skeleton */}
          <div className="space-y-5">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="
                  animate-pulse
                  border-b
                  border-white/[0.08]
                  pb-6
                "
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-[#E9EBDD]" />

                  <div className="space-y-2">
                    <div className="h-3 w-28 bg-[#E9EBDD]" />
                    <div className="h-2 w-20 bg-[#E9EBDD]" />
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="h-3 w-full bg-[#E9EBDD]" />
                  <div className="h-3 w-4/5 bg-[#E9EBDD]" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    );
  }

  return (
    <section className="mt-14 border-t border-white/10 pt-10 md:mt-16 md:pt-12">
      <div className="mx-auto max-w-5xl">

        {/* =========================================
            HEADER
        ========================================== */}

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#71805B]">
              <FiSun className="h-4 w-4 text-[#C6A548]" />
              Customer Feedback
            </div>

            <h2
              className="text-2xl font-bold text-white sm:text-3xl"
              style={{
                fontFamily: "Playfair Display, serif",
              }}
            >
              Customer Reviews
            </h2>

            <p className="mt-2 text-sm text-[#7A806F]">
              See what our customers have to say.
            </p>
          </div>

          {/* Review Count */}
          {reviews.length > 0 && (
            <div
              className="
                inline-flex
                w-fit
                items-center
                gap-2
                border
                border-white/10
                bg-[#E59819]/15 text-[#E59819]
                px-3
                py-2
                text-xs
                font-semibold
                uppercase
                tracking-[0.08em]
                text-[#536A35]
              "
            >
              <FiMessageCircle className="h-4 w-4" />

              {reviews.length}{" "}
              {reviews.length === 1
                ? "Review"
                : "Reviews"}
            </div>
          )}
        </div>

        {/* Decorative Divider */}
        <div className="mb-8 flex items-center gap-3">
          <span className="h-px w-12 bg-[#C6A548]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#8CA15C]" />
          <span className="h-px flex-1 bg-[#E8E7DC]" />
        </div>

        {/* =========================================
            EMPTY STATE
        ========================================== */}

        {reviews.length === 0 ? (
          <div
            className="
              border
              border-white/10
              bg-[#14151B]
              px-6
              py-10
              text-center
            "
          >
            <div
              className="
                mx-auto
                flex
                h-12
                w-12
                items-center
                justify-center
                bg-[#E7EDD4]
                text-[#657A3D]
              "
            >
              <FiMessageCircle className="h-5 w-5" />
            </div>

            <h3
              className="
                mt-4
                text-lg
                font-semibold
                text-white
              "
            >
              No Reviews Yet
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#9CA3AF]">
              Be the first to share your experience
              with this product.
            </p>
          </div>
        ) : (
          /* =========================================
             REVIEWS LIST
          ========================================== */

          <div className="divide-y divide-[#E8E7DC]">

            {reviews.map((review) => {
              const firstName =
                review.user?.firstName || "";

              const lastName =
                review.user?.lastName || "";

              const initial = firstName
                ? firstName.charAt(0).toUpperCase()
                : "U";

              const fullName =
                `${firstName} ${lastName}`.trim() ||
                "Customer";

              const formattedDate =
                new Date(
                  review.createdAt
                ).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                });

              return (
                <article
                  key={review._id}
                  className="
                    py-7
                    first:pt-0
                    last:pb-0
                  "
                >
                  {/* =================================
                      USER HEADER
                  ================================== */}

                  <div className="flex items-start justify-between gap-4">

                    <div className="flex min-w-0 items-center gap-3">

                      {/* Avatar */}
                      {review.user?.profileImage ? (
                        <img
                          src={review.user.profileImage}
                          alt={fullName}
                          className="
                            h-11
                            w-11
                            shrink-0
                            rounded-full
                            border
                            border-white/10
                            object-cover
                          "
                        />
                      ) : (
                        <div
                          className="
                            flex
                            h-11
                            w-11
                            shrink-0
                            items-center
                            justify-center
                            rounded-full
                            bg-[#E8EED9]
                            text-sm
                            font-semibold
                            text-[#536A35]
                          "
                        >
                          {initial}
                        </div>
                      )}

                      {/* User Info */}
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-white sm:text-base">
                          {fullName}
                        </h3>

                        <p className="mt-0.5 text-xs text-[#8A8F82]">
                          {formattedDate}
                        </p>
                      </div>
                    </div>

                    {/* =================================
                        STAR RATING
                    ================================== */}

                    <div
                      className="
                        flex
                        shrink-0
                        items-center
                        gap-0.5
                        border
                        border-[#E3D7A7]
                        bg-[rgba(229,152,25,0.1)]
                        px-2.5
                        py-1.5
                      "
                    >
                      {[1, 2, 3, 4, 5].map(
                        (star) => (
                          <FiStar
                            key={star}
                            className={`
                              h-3.5
                              w-3.5
                              ${
                                star <=
                                review.rating
                                  ? "fill-[#C6A548] text-[#C6A548]"
                                  : "text-[#D4D2C5]"
                              }
                            `}
                          />
                        )
                      )}
                    </div>
                  </div>

                  {/* =================================
                      REVIEW TEXT
                  ================================== */}

                  <div className="mt-4 pl-0 sm:pl-14">
                    <p
                      className="
                        text-sm
                        leading-7
                        text-[#626B60]
                      "
                    >
                      {review.review}
                    </p>
                  </div>

                  {/* Verified / Natural Accent */}
                  <div className="mt-4 flex items-center gap-1.5 pl-0 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#8A966E] sm:pl-14">
                    <FiSun className="h-3 w-3 text-[#C6A548]" />
                    Customer Experience
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductReviews;
