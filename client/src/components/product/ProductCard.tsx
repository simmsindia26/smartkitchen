import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiShoppingCart,
  FiStar,
  FiArrowUpRight,
  FiHeart,
} from "react-icons/fi";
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
  productType: "PHYSICAL" | "DIGITAL";
  description?: string;
}

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  const [loading, setLoading] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  const isDigitalProduct = product.productType === "DIGITAL";
  const isOutOfStock = !isDigitalProduct && product.stock <= 0;

  const finalPrice =
    product.discountPrice > 0 ? product.discountPrice : product.price;

  const discount =
    product.discountPrice > 0 && product.price > 0
      ? Math.round(
          ((product.price - product.discountPrice) / product.price) * 100
        )
      : 0;

  const formattedFinalPrice = finalPrice.toLocaleString("en-IN");
  const formattedOriginalPrice = product.price.toLocaleString("en-IN");

  const addToCart = async () => {
    if (loading || isOutOfStock) return;

    try {
      setLoading(true);

      await api.post("/cart", {
        productId: product._id,
        quantity: 1,
      });

      window.dispatchEvent(new Event("cartUpdated"));
      toast.success("Added to cart.");
    } catch (err: any) {
      if (err.response?.status === 401) {
        toast("Please login to add items to your cart.", {
          icon: "🔒",
          style: {
            background: "#14151B",
            color: "#fff",
            border: "1px solid rgba(229,152,25,0.4)",
          },
        });
        return;
      }

      toast.error(err.response?.data?.message || "Unable to add to cart.");
    } finally {
      setLoading(false);
    }
  };

  const addToWishlist = async () => {
    if (wishlistLoading) return;

    try {
      setWishlistLoading(true);

      await api.post("/wishlist", {
        productId: product._id,
      });

      window.dispatchEvent(new Event("wishlistUpdated"));
      toast.success("Added to wishlist.");
    } catch (err: any) {
      if (err.response?.status === 401) {
        toast("Please login to add items to your wishlist.", {
          icon: "🔒",
          style: {
            background: "#14151B",
            color: "#fff",
            border: "1px solid rgba(229,152,25,0.4)",
          },
        });
        return;
      }

      toast.error(err.response?.data?.message || "Unable to add to wishlist.");
    } finally {
      setWishlistLoading(false);
    }
  };

  return (
    <article
      className="
        group relative flex h-full flex-col
        overflow-hidden rounded-2xl
        border border-white/[0.08]
        bg-[#131418]/90 backdrop-blur-xl
        transition-all duration-300
        hover:-translate-y-1
        hover:border-[#E59819]/50
        hover:shadow-[0_8px_25px_rgba(229,152,25,0.12)]
      "
    >
      {/* COMPACT PRODUCT IMAGE CONTAINER - Reduced height so card fits on screen */}
      <Link
        to={`/product/${product.slug}`}
        className="relative block h-36 sm:h-40 md:h-44 w-full overflow-hidden bg-gradient-to-b from-[#1C1E24] to-[#121317]"
      >
        <div className="relative h-full w-full flex items-center justify-center p-2.5">
          <img
            src={
              product.images?.[0]?.url ||
              "https://placehold.co/600x600/181920/E59819?text=Smart+Kitchen"
            }
            alt={product.name}
            loading="lazy"
            className="
              h-full w-full object-contain
              transition-transform duration-500 ease-out
              group-hover:scale-105
            "
          />

          {/* DARK VIGNETTE */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#131418] via-transparent to-transparent opacity-70" />

          {/* FEATURED BADGE */}
          {product.featured && (
            <span
              className="
                absolute left-2 top-2 z-[1]
                inline-flex items-center gap-1
                rounded-full border border-[#E59819]/40
                bg-[#E59819]/15 px-2 py-0.5 text-[8.5px]
                font-bold uppercase tracking-wider text-[#E59819]
                shadow-sm backdrop-blur-md
              "
            >
              <FiStar className="h-2 w-2" />
              Featured
            </span>
          )}

          {/* DIGITAL BADGE */}
          {isDigitalProduct && (
            <span
              className="
                absolute bottom-2 left-2 z-[1]
                inline-flex items-center gap-1
                rounded-full border border-white/20
                bg-black/60 px-2 py-0.5 text-[8.5px]
                font-bold uppercase tracking-wider text-white
                shadow-sm backdrop-blur-md
              "
            >
              Digital
            </span>
          )}

          {/* OUT OF STOCK */}
          {isOutOfStock && (
            <div className="absolute inset-0 z-[2] flex items-center justify-center bg-black/75 backdrop-blur-[2px]">
              <span className="rounded-md border border-red-500/40 bg-red-500/20 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-red-300">
                Out of Stock
              </span>
            </div>
          )}
        </div>
      </Link>

      {/* WISHLIST BUTTON */}
      <button
        type="button"
        onClick={() => void addToWishlist()}
        disabled={wishlistLoading}
        aria-label={`Add ${product.name} to wishlist`}
        title="Add to wishlist"
        className="
          absolute right-2 top-2 z-10
          flex h-7 w-7 items-center justify-center
          rounded-full border border-white/10
          bg-black/60 text-gray-300 shadow-sm
          backdrop-blur-md transition-all duration-200
          hover:scale-105 hover:border-[#E59819]/60
          hover:bg-[#E59819]/15 hover:text-[#E59819]
          disabled:cursor-not-allowed disabled:opacity-60
        "
      >
        <FiHeart
          className={`h-3 w-3 ${wishlistLoading ? "animate-pulse" : ""}`}
        />
      </button>

      {/* COMPACT PRODUCT DETAILS */}
      <div className="flex flex-1 flex-col p-3 sm:p-3.5">
        {/* Rating & Discount */}
        <div className="mb-1 flex items-center justify-between">
          <div className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#E59819]">
            <FiStar className="h-2.5 w-2.5 fill-[#E59819] text-[#E59819]" />
            <span className="text-gray-300">
              {product.rating ? product.rating.toFixed(1) : "4.8"}
            </span>
          </div>

          {discount > 0 && (
            <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#E59819]">
              SAVE {discount}%
            </span>
          )}
        </div>

        {/* Title & Arrow */}
        <div className="flex items-start justify-between gap-1.5">
          <Link to={`/product/${product.slug}`} className="block flex-1">
            <h3
              className="
                font-display text-xs sm:text-sm font-semibold leading-snug
                text-white transition-colors duration-200
                group-hover:text-[#E59819] line-clamp-2 min-h-[32px] sm:min-h-[36px]
              "
            >
              {product.name}
            </h3>
          </Link>

          <Link
            to={`/product/${product.slug}`}
            aria-label="View product"
            className="
              flex h-6 w-6 shrink-0 items-center justify-center
              rounded-full bg-[#E59819]/15 text-[#E59819]
              transition-all duration-300
              group-hover:bg-[#E59819] group-hover:text-black
              group-hover:scale-105
            "
          >
            <FiArrowUpRight size={13} className="stroke-[2.5]" />
          </Link>
        </div>

        {/* Price */}
        <div className="mt-1.5 flex items-baseline gap-1.5">
          <span className="text-sm font-bold text-[#E59819] sm:text-base">
            ₹{formattedFinalPrice}
          </span>

          {product.discountPrice > 0 && (
            <span className="text-[10px] font-medium text-gray-500 line-through sm:text-[11px]">
              ₹{formattedOriginalPrice}
            </span>
          )}
        </div>

        {/* Divider */}
        <div className="my-2 h-px w-full bg-white/[0.06]" />

        {/* Add to Cart Button */}
        <button
          type="button"
          onClick={() => void addToCart()}
          disabled={loading || isOutOfStock}
          className="
            mt-auto flex w-full items-center justify-center
            gap-1.5 rounded-xl border border-white/10
            bg-white/[0.04] px-2.5 py-1.5 text-[10.5px] font-bold
            uppercase tracking-wider text-white backdrop-blur-md
            transition-all duration-300
            hover:border-[#E59819] hover:bg-[#E59819] hover:text-black
            hover:shadow-[0_0_15px_rgba(229,152,25,0.35)]
            disabled:cursor-not-allowed disabled:opacity-40
            disabled:hover:border-white/10 disabled:hover:bg-white/[0.04]
            disabled:hover:text-white
          "
        >
          <FiShoppingCart className="h-3 w-3" />
          <span>
            {loading
              ? "Adding..."
              : isOutOfStock
              ? "Sold Out"
              : isDigitalProduct
              ? "Get Digital"
              : "Add to Cart"}
          </span>
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
