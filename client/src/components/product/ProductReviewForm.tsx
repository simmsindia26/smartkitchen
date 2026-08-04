import { useState } from "react";
import { FiStar } from "react-icons/fi";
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
    try {
      setLoading(true);

      await api.post("/reviews", {
        productId,
        rating,
        review,
      });

      toast.success("Review submitted successfully.");

      setReview("");
      setRating(5);

      window.location.reload();

    } catch (err: any) {
      toast.error(
        err.response?.data?.message ||
        "Unable to submit review."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mt-16 border-t border-[hsl(var(--ink))/0.15] pt-12">
      {/* Header */}
      <h2 className="font-display text-2xl sm:text-3xl font-bold text-[hsl(var(--ink))]">
        Write a Review
      </h2>
      <p className="mt-1.5 text-xs font-mono uppercase tracking-wider text-[hsl(var(--ink))/0.6] mb-8">
        We would love to hear your feedback on this product.
      </p>

      {/* Star Rating Selector - Interative Paper Buttons */}
      <div className="mb-8 flex flex-wrap gap-2.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setRating(star)}
            aria-label={`Rate ${star} stars`}
            className={`flex items-center gap-1 px-4 py-2 paper-border transition-all duration-150 ${
              star <= rating
                ? "bg-[hsl(var(--mustard))] text-[hsl(var(--ink))] shadow-paper-sm translate-x-0.5 translate-y-0.5"
                : "bg-[hsl(var(--paper))] text-[hsl(var(--ink))] hover:bg-[hsl(var(--clay))]"
            }`}
          >
            <FiStar
              size={18}
              className={
                star <= rating
                  ? "fill-[hsl(var(--ink))] text-[hsl(var(--ink))]"
                  : "text-[hsl(var(--ink))/0.3]"
              }
            />
            {star <= rating && (
              <span className="font-mono font-bold text-xs pt-0.5">{star}</span>
            )}
          </button>
        ))}
      </div>

      {/* Review Textarea - Sharp Paper Input */}
      <div className="relative paper-border bg-[hsl(var(--paper))] shadow-paper-sm">
        <textarea
          rows={6}
          value={review}
          onChange={(e) => setReview(e.target.value)}
          placeholder="Share your honest experience..."
          className="w-full h-full p-5 font-sans text-sm text-[hsl(var(--ink))] bg-transparent focus:ring-0 focus:outline-none placeholder:text-[hsl(var(--ink))/0.4]"
        />
        <div className="absolute bottom-2 right-3 font-mono text-[10px] text-[hsl(var(--ink))/0.4]">
          ({review.length} characters)
        </div>
      </div>

      {/* Submit Button - Primary Paper Button */}
      <button
        onClick={submitReview}
        disabled={loading}
        className="
          mt-8
          min-w-[180px]
          flex
          items-center
          justify-center
          gap-2
          bg-[hsl(var(--primary))]
          text-[hsl(var(--paper))]
          py-3.5
          px-8
          font-mono
          font-bold
          text-sm
          uppercase
          tracking-wider
          paper-border
          shadow-paper
          hover:bg-[hsl(var(--accent))]
          transition-all
          active:translate-x-0.5
          active:translate-y-0.5
          active:shadow-none
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        {loading ? "Submitting..." : "Submit Review"}
      </button>

    </section>
  );
};

export default ProductReviewForm;