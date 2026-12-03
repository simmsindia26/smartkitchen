import { useState } from "react";
import {
  FiStar,
  FiMessageCircle,
  FiSun,
  FiCheck,
} from "react-icons/fi";
import { toast } from "sonner";
import api from "../../services/api";

interface Props {
  productId: string;
}

const ProductReviewForm = ({ productId }: Props) => {
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);

  const submitReview = async () => {
    if (!review.trim()) {
      toast.error("Please write a review before submitting.");
      return;
    }

    try {
      setLoading(true);

      await api.post("/reviews", {
        productId,
        rating,
        review: review.trim(),
      });

      toast.success("Review submitted successfully.");

      setReview("");
      setRating(5);

      window.location.reload();
    } catch (err: any) {
      toast.error(
        err.response?.data?.message || "Unable to submit review."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mt-16 border-t border-white/10 pt-12">
      {/* Header */}
      <div className="max-w-2xl">
        <div className="flex items-center gap-2 mb-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E59819]/15 text-[#E59819] text-[#E59819]">
            <FiMessageCircle size={17} />
          </div>

          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E59819]">
            Your Experience
          </span>
        </div>

        <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
          Write a Review
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#9CA3AF]">
          We would love to hear about your experience with this product.
          Your feedback helps us improve and helps others make better choices.
        </p>
      </div>

      {/* Rating Section */}
      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <label className="text-sm font-semibold text-white">
            Your Rating
          </label>

          <span className="text-xs text-[#9CA3AF]">
            {rating} out of 5
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5].map((star) => {
            const active = star <= rating;

            return (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                aria-label={`Rate ${star} stars`}
                className={`
                  group
                  flex
                  h-11
                  min-w-[48px]
                  items-center
                  justify-center
                  gap-1.5
                  rounded-lg
                  border
                  transition-all
                  duration-200
                  ${
                    active
                      ? "border-[#C6A548] bg-[rgba(229,152,25,0.15)] text-white"
                      : "border-white/10 bg-[#131418]/85 text-white text-[#B9BDB2] hover:border-[#A6B57A] hover:bg-[#E59819]/15 text-[#E59819]"
                  }
                `}
              >
                <FiStar
                  size={18}
                  className={
                    active
                      ? "fill-[#C6A548] text-[#C6A548]"
                      : "text-[#B9BDB2] group-hover:text-[#E59819]"
                  }
                />

                <span
                  className={`text-xs font-semibold ${
                    active ? "text-white" : "text-[#9CA3AF]"
                  }`}
                >
                  {star}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Rating Message */}
      <div className="mt-5 flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#14151B] px-4 py-3">
        <FiSun className="shrink-0 text-[#C6A548]" size={17} />

        <p className="text-xs leading-5 text-[#6F756A]">
          {rating === 5
            ? "Wonderful! We're glad you had such a great experience."
            : rating === 4
            ? "Thank you! We're happy you enjoyed the product."
            : rating === 3
            ? "Thank you for your honest feedback."
            : rating === 2
            ? "We're sorry the experience wasn't what you expected."
            : "We're sorry to hear about your experience. Your feedback matters to us."}
        </p>
      </div>

      {/* Review Input */}
      <div className="mt-7">
        <div className="mb-3 flex items-center justify-between">
          <label
            htmlFor="product-review"
            className="text-sm font-semibold text-white"
          >
            Your Review
          </label>

          <span className="text-xs text-[#9CA3AF]">
            {review.length} characters
          </span>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#131418]/85 text-white transition-colors duration-200 focus-within:border-[#A6B57A] focus-within:ring-2 focus-within:ring-[#A6B57A]/20">
          <textarea
            id="product-review"
            rows={6}
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="Share your honest experience with this product..."
            maxLength={2000}
            className="
              w-full
              resize-none
              bg-transparent
              px-5
              py-4
              text-sm
              leading-6
              text-white
              outline-none
              placeholder:text-[#A1A69A]
            "
          />

          <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#14151B] px-4 py-2.5">
            <div className="flex items-center gap-2 text-[11px] text-[#9CA3AF]">
              <FiCheck size={13} className="text-[#E59819]" />
              <span>Your honest feedback is appreciated.</span>
            </div>

            <span className="text-[10px] text-[#9A9F94]">
              Max 2000
            </span>
          </div>
        </div>
      </div>

      {/* Submit Area */}
      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E59819]/15 text-[#E59819] text-[#E59819]">
            <FiSun size={15} />
          </div>

          <p className="max-w-md text-xs leading-5 text-[#9CA3AF]">
            Reviews help our community discover appliances and cookware that elevate their
            smart kitchen experience.
          </p>
        </div>

        <button
          type="button"
          onClick={submitReview}
          disabled={loading || !review.trim()}
          className="
            inline-flex
            min-w-[180px]
            items-center
            justify-center
            gap-2
            rounded-lg
            bg-[#E59819] text-black
            px-7
            py-3.5
            text-sm
            font-semibold
            text-white
            transition-all
            duration-200
            hover:bg-[#385C47]
            hover:shadow-md
            disabled:cursor-not-allowed
            disabled:opacity-50
            disabled:hover:bg-[#E59819] text-black
            disabled:hover:shadow-none
          "
        >
          {loading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Submitting...
            </>
          ) : (
            <>
              <FiMessageCircle size={17} />
              Submit Review
            </>
          )}
        </button>
      </div>
    </section>
  );
};

export default ProductReviewForm;
