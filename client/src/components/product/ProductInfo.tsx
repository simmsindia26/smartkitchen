import { useState } from "react";
import {
  FiHeart,
  FiMinus,
  FiPlus,
  FiShare2,
  FiShoppingCart,
} from "react-icons/fi";
import { toast } from "sonner";

import api from "../../services/api";

interface Product {
  _id: string;
  name: string;
  shortDescription: string;
  price: number;
  discountPrice: number;
  stock: number;
  sku: string;
  featured: boolean;
  rating: number;
  numReviews: number;
  category?: {
    _id: string;
    name: string;
  };
  festival?: {
    _id: string;
    name: string;
  };
}

interface Props {
  product: Product;
}

const ProductInfo = ({ product }: Props) => {
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  const increase = () => {
    if (quantity < product.stock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const discount =
    product.discountPrice > 0
      ? Math.round(
          ((product.price - product.discountPrice) / product.price) * 100
        )
      : 0;

  const finalPrice =
    product.discountPrice > 0 ? product.discountPrice : product.price;

  const addToCart = async () => {
    try {
      setLoading(true);

      await api.post("/cart", {
        productId: product._id,
        quantity,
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

  const buyNow = async () => {
    try {
      setLoading(true);

      await api.post("/cart", {
        productId: product._id,
        quantity,
      });

      // Dispatch event to dynamically trigger navbar cart update
      window.dispatchEvent(new Event("cartUpdated"));

      window.location.href = "/cart";
    } catch (err: any) {
      console.log(err.response?.data);

      toast.error(
        err.response?.data?.message || "Unable to continue."
      );
    } finally {
      setLoading(false);
    }
  };

  const addToWishlist = async () => {
    try {
      setWishlistLoading(true);

      await api.post("/wishlist", {
        productId: product._id,
      });

      toast.success("Added to wishlist.");
    } catch (err: any) {
      console.log(err.response?.data);

      toast.error(
        err.response?.data?.message || "Unable to add to wishlist."
      );
    } finally {
      setWishlistLoading(false);
    }
  };

  const shareProduct = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: product.name,
          text: product.shortDescription,
          url: window.location.href,
        });

        return;
      }

      await navigator.clipboard.writeText(window.location.href);

      toast.success("Product link copied.");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="space-y-6 text-[hsl(var(--ink))]">
      {/* Paper Tag Badges */}
      <div className="flex flex-wrap items-center gap-3">
        {product.featured && (
          <span className="bg-[hsl(var(--moss))] text-[hsl(var(--paper))] px-3.5 py-1 text-xs font-mono font-bold uppercase tracking-wider paper-border shadow-paper-sm">
            Featured
          </span>
        )}

        {discount > 0 && (
          <span className="bg-[hsl(var(--accent))] text-[hsl(var(--paper))] px-3.5 py-1 text-xs font-mono font-bold uppercase tracking-wider paper-border shadow-paper-sm">
            {discount}% OFF
          </span>
        )}
      </div>

      {/* Main Title */}
      <h1 className="font-display font-semibold text-3xl sm:text-4xl leading-[1.1] tracking-tight text-[hsl(var(--ink))]">
        {product.name}
      </h1>

      {/* Rating & Stock Line */}
      <div className="flex flex-wrap items-center gap-4 text-sm font-mono">
        <div className="inline-flex items-center gap-1.5 bg-[hsl(var(--mustard))] px-2.5 py-1 paper-border shadow-paper-sm text-xs font-bold">
          <span>★</span>
          <span>{product.rating ? product.rating.toFixed(1) : "0.0"}</span>
          <span className="text-[hsl(var(--ink))/0.7]">
            ({product.numReviews || 0})
          </span>
        </div>

        {product.stock > 0 ? (
          <span className="text-[hsl(var(--moss))] font-bold uppercase tracking-wider">
            In Stock ({product.stock})
          </span>
        ) : (
          <span className="text-[hsl(var(--accent))] font-bold uppercase tracking-wider">
            Out of Stock
          </span>
        )}
      </div>

      {/* Clean Price Highlight */}
      <div className="flex items-baseline gap-4 py-1">
        <span className="font-display font-black text-4xl text-[hsl(var(--primary))]">
          ₹{finalPrice}
        </span>

        {product.discountPrice > 0 && (
          <span className="font-display font-bold text-xl text-[hsl(var(--ink))/0.4] line-through">
            ₹{product.price}
          </span>
        )}
      </div>

      {/* Clean Borderless Short Description */}
      <p className="text-base leading-relaxed text-[hsl(var(--ink))/0.85] font-sans">
        {product.shortDescription}
      </p>

      {/* Quantity Selector & Add to Cart */}
      <div className="pt-2 flex flex-col sm:flex-row items-stretch gap-4">
        {/* Quantity Control */}
        <div className="flex items-center justify-between paper-border shadow-paper-sm bg-[hsl(var(--paper))]">
          <button
            onClick={decrease}
            disabled={quantity <= 1}
            className="p-3.5 hover:bg-[hsl(var(--clay))] transition-colors disabled:opacity-40"
            aria-label="Decrease quantity"
          >
            <FiMinus className="w-4 h-4" />
          </button>

          <span className="w-10 text-center font-mono font-bold text-base">
            {quantity}
          </span>

          <button
            onClick={increase}
            disabled={quantity >= product.stock}
            className="p-3.5 hover:bg-[hsl(var(--clay))] transition-colors disabled:opacity-40"
            aria-label="Increase quantity"
          >
            <FiPlus className="w-4 h-4" />
          </button>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={addToCart}
          disabled={loading || product.stock === 0}
          className="
            flex-1
            flex
            items-center
            justify-center
            gap-3
            bg-[hsl(var(--primary))]
            text-[hsl(var(--paper))]
            py-3.5
            px-6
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
          <FiShoppingCart className="w-5 h-5 stroke-[2.5]" />
          {loading ? "Adding..." : "Add To Cart"}
        </button>
      </div>

      {/* Buy Now Button */}
      <button
        onClick={buyNow}
        disabled={loading || product.stock === 0}
        className="
          w-full
          bg-[hsl(var(--mustard))]
          text-[hsl(var(--ink))]
          py-3.5
          px-6
          font-mono
          font-bold
          text-sm
          uppercase
          tracking-wider
          paper-border
          shadow-paper
          hover:bg-[hsl(var(--clay))]
          transition-all
          active:translate-x-0.5
          active:translate-y-0.5
          active:shadow-none
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        Buy Now
      </button>

      {/* Clean Metadata Rows */}
      <div className="border-t border-[hsl(var(--ink))/0.15] pt-4 space-y-2.5 font-mono text-xs">
        <div className="flex items-center justify-between">
          <span className="font-bold uppercase text-[hsl(var(--ink))/0.6]">Category</span>
          <span className="font-semibold text-[hsl(var(--ink))]">{product.category?.name || "-"}</span>
        </div>

        {product.festival?.name && (
          <div className="flex items-center justify-between">
            <span className="font-bold uppercase text-[hsl(var(--ink))/0.6]">Festival</span>
            <span className="font-semibold text-[hsl(var(--ink))]">{product.festival.name}</span>
          </div>
        )}

        <div className="flex items-center justify-between">
          <span className="font-bold uppercase text-[hsl(var(--ink))/0.6]">SKU</span>
          <span className="font-semibold text-[hsl(var(--ink))]">{product.sku}</span>
        </div>
      </div>

      {/* Secondary Actions: Wishlist & Share */}
      <div className="flex gap-4 pt-1">
        <button
          onClick={addToWishlist}
          disabled={wishlistLoading}
          className="
            flex-1
            flex
            items-center
            justify-center
            gap-2
            bg-[hsl(var(--paper))]
            text-[hsl(var(--ink))]
            py-2.5
            px-4
            font-mono
            text-xs
            font-bold
            uppercase
            tracking-wider
            paper-border
            shadow-paper-sm
            hover:bg-[hsl(var(--clay))]
            transition-all
            disabled:opacity-50
          "
        >
          <FiHeart className="w-4 h-4" />
          {wishlistLoading ? "Adding..." : "Wishlist"}
        </button>

        <button
          onClick={shareProduct}
          className="
            flex-1
            flex
            items-center
            justify-center
            gap-2
            bg-[hsl(var(--paper))]
            text-[hsl(var(--ink))]
            py-2.5
            px-4
            font-mono
            text-xs
            font-bold
            uppercase
            tracking-wider
            paper-border
            shadow-paper-sm
            hover:bg-[hsl(var(--clay))]
            transition-all
          "
        >
          <FiShare2 className="w-4 h-4" />
          Share
        </button>
      </div>
    </div>
  );
};

export default ProductInfo;