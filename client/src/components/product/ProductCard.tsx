import { useState } from "react";
import { Link } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";
import { toast } from "sonner";

import api from "../../services/api";

export interface Product {
  _id: string;
  name: string;
  slug: string;
  images: {
    url: string;
  }[];
  price: number;
  discountPrice: number;
  stock: number;
  featured: boolean;
  rating: number;
}

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  const [loading, setLoading] = useState(false);

  const finalPrice =
    product.discountPrice > 0 ? product.discountPrice : product.price;

  const discount =
    product.discountPrice > 0
      ? Math.round(
          ((product.price - product.discountPrice) / product.price) * 100
        )
      : 0;

  const addToCart = async () => {
    try {
      setLoading(true);

      await api.post("/cart", {
        productId: product._id,
        quantity: 1,
      });

      // Dispatch event to dynamically trigger navbar cart update
      window.dispatchEvent(new Event("cartUpdated"));

      toast.success("Added to cart.");
    } catch (err: any) {
      console.log(err.response?.data);

      toast.error(
        err.response?.data?.message || "Unable to add to cart."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="group relative bg-[hsl(var(--paper))] paper-border  transition-all duration-200 flex flex-col justify-between">
      {/* Stacked Shadow Background Effect */}
      <div className="absolute inset-0 bg-[hsl(var(--clay))] paper-border -z-10 translate-x-1.5 translate-y-1.5 md:translate-x-2 md:translate-y-2 pointer-events-none group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />

      <div>
        {/* Product Image Section */}
        <Link
          to={`/product/${product.slug}`}
          className="relative block overflow-hidden paper-border border-x-0 border-t-0 bg-[hsl(var(--ink))]"
        >
          <img
            src={
              product.images?.[0]?.url ||
              "https://placehold.co/600x600"
            }
            alt={product.name}
            className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Featured Badge */}
          {product.featured && (
            <span className="absolute left-2 top-2 md:left-3 md:top-3 bg-[hsl(var(--primary))] text-[hsl(var(--paper))] px-2 py-0.5 md:px-3 md:py-1 font-mono text-[10px] md:text-xs font-bold uppercase tracking-wider paper-border shadow-paper-sm">
              Featured
            </span>
          )}

          {/* Discount Badge */}
          {discount > 0 && (
            <span className="absolute right-2 top-2 md:right-3 md:top-3 bg-[hsl(var(--accent))] text-[hsl(var(--paper))] px-2 py-0.5 md:px-3 md:py-1 font-mono text-[10px] md:text-xs font-bold uppercase tracking-wider paper-border shadow-paper-sm">
              {discount}% OFF
            </span>
          )}

          {/* Out of Stock Overlay */}
          {product.stock <= 0 && (
            <div className="absolute inset-0 flex items-center justify-center bg-[hsl(var(--ink))/0.85] p-2 text-center">
              <span className="bg-[hsl(var(--mustard))] text-[hsl(var(--ink))] px-2.5 py-1 md:px-4 md:py-2 font-display font-black text-xs md:text-lg uppercase tracking-wider paper-border shadow-paper">
                Out of Stock
              </span>
            </div>
          )}
        </Link>

        {/* Product Info Section (Responsive padding & text scaling for mobile 2-col) */}
        <div className="p-3 md:p-5 space-y-2 md:space-y-3">
          {/* Rating Badge */}
          <div className="inline-flex items-center gap-1 bg-[hsl(var(--mustard))] px-2 py-0.5 text-[10px] md:text-xs font-bold text-[hsl(var(--ink))] paper-border shadow-paper-sm">
            <span>★</span>
            <span>{product.rating ? product.rating.toFixed(1) : "0.0"}</span>
          </div>

          {/* Title */}
          <Link to={`/product/${product.slug}`} className="block">
            <h3 className="line-clamp-2 font-display font-bold text-sm md:text-xl text-[hsl(var(--ink))] leading-tight hover:text-[hsl(var(--accent))] transition-colors">
              {product.name}
            </h3>
          </Link>

          {/* Pricing */}
          <div className="flex items-baseline gap-1.5 md:gap-2 pt-0.5">
            <span className="font-display font-black text-lg md:text-2xl text-[hsl(var(--primary))]">
              ₹{finalPrice}
            </span>

            {product.discountPrice > 0 && (
              <span className="text-xs md:text-sm font-bold text-[hsl(var(--ink))/0.5] line-through">
                ₹{product.price}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="p-3 pt-0 md:p-5 md:pt-0">
        <button
          onClick={addToCart}
          disabled={loading || product.stock <= 0}
          className="
            w-full
            flex
            items-center
            justify-center
            gap-1.5
            md:gap-2
            bg-[hsl(var(--primary))]
            text-[hsl(var(--paper))]
            py-2.5
            px-2
            md:py-3.5
            md:px-4
            font-mono
            text-xs
            md:text-sm
            font-bold
            uppercase
            tracking-wider
            rounded-none
            paper-border
            shadow-paper-sm
            transition-all
            hover:bg-[hsl(var(--accent))]
            hover:text-[hsl(var(--paper))]
            active:translate-x-0.5
            active:translate-y-0.5
            active:shadow-none
            disabled:cursor-not-allowed
            disabled:opacity-50
            disabled:hover:bg-[hsl(var(--primary))]
          "
        >
          <FiShoppingCart className="w-3.5 h-3.5 md:w-4 md:h-4 stroke-[2.5]" />
          <span className="truncate">
            {loading
              ? "Adding..."
              : product.stock > 0
              ? "Add to Cart"
              : "Sold Out"}
          </span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;