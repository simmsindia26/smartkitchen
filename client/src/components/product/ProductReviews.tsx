import { useEffect, useState } from "react";
import { FiStar } from "react-icons/fi";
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
      const res = await api.get(`/reviews/${productId}`);

      setReviews(res.data.data);
    } catch (error) {
      console.error("Failed to fetch reviews:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="mt-16 border-t border-[hsl(var(--ink))/0.15] pt-12">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[hsl(var(--ink))]">
          Customer Reviews
        </h2>
        <div className="mt-6 font-mono text-xs text-[hsl(var(--ink))/0.5] uppercase tracking-wider">
          Loading reviews...
        </div>
      </section>
    );
  }

  return (
    <section className="mt-16 border-t border-[hsl(var(--ink))/0.15] pt-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[hsl(var(--ink))]">
          Customer Reviews
        </h2>

        {reviews.length > 0 && (
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--ink))/0.6]">
            {reviews.length} {reviews.length === 1 ? "Review" : "Reviews"}
          </span>
        )}
      </div>

      {/* Empty State - Borderless Paper Note */}
      {reviews.length === 0 ? (
        <div className="py-8 font-mono text-left">
          <h3 className="text-base font-bold text-[hsl(var(--ink))] uppercase tracking-wider">
            No Reviews Yet
          </h3>
          <p className="mt-1 text-xs text-[hsl(var(--ink))/0.6]">
            Be the first to review this product.
          </p>
        </div>
      ) : (
        /* Reviews List - Divided Rows with Clean Spacing */
        <div className="divide-y divide-[hsl(var(--ink))/0.15]">
          {reviews.map((review) => {
            const initial = review.user?.firstName
              ? review.user.firstName.charAt(0).toUpperCase()
              : "?";

            return (
              <div key={review._id} className="py-6 first:pt-0 last:pb-0 space-y-3">
                {/* User & Rating Header Line */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    {/* User Avatar / Fallback Initial */}
                    {review.user?.profileImage ? (
                      <img
                        src={review.user.profileImage}
                        alt={review.user.firstName}
                        className="w-9 h-9 object-cover paper-border"
                      />
                    ) : (
                      <div className="w-9 h-9 bg-[hsl(var(--clay))] text-[hsl(var(--ink))] font-mono font-bold text-sm flex items-center justify-center paper-border shrink-0">
                        {initial}
                      </div>
                    )}

                    <div>
                      <h3 className="font-sans font-bold text-base text-[hsl(var(--ink))] leading-tight">
                        {review.user?.firstName} {review.user?.lastName}
                      </h3>
                      <p className="font-mono text-[11px] text-[hsl(var(--ink))/0.5] mt-0.5">
                        {new Date(review.createdAt).toLocaleDateString(
                          undefined,
                          {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          }
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Stars Rating Display */}
                  <div className="flex items-center gap-1 bg-[hsl(var(--mustard))] px-2 py-0.5 paper-border shadow-paper-sm shrink-0">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FiStar
                        key={star}
                        size={12}
                        className={
                          star <= review.rating
                            ? "fill-[hsl(var(--ink))] text-[hsl(var(--ink))]"
                            : "text-[hsl(var(--ink))/0.3]"
                        }
                      />
                    ))}
                  </div>
                </div>

                {/* Review Body */}
                <p className="text-sm leading-relaxed text-[hsl(var(--ink))/0.85] font-sans pl-12">
                  {review.review}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default ProductReviews;