import { useState } from "react";
import {
  FiHeart,
  FiMinus,
  FiPlus,
  FiShare2,
  FiShoppingCart,
  FiDownload,
  FiStar,
  FiSun,
  FiCheck,
} from "react-icons/fi";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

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

  productType: "PHYSICAL" | "DIGITAL";

  category?: {
    _id: string;
    name: string;
  };

  festival?: {
    _id: string;
    name: string;
  };

  digitalProduct?: {
    fileType?: string;
    fileName?: string;
    fileUrl?: string;
    fileSize?: number;
    duration?: number;
  };
}

interface Props {
  product: Product;
}

const ProductInfo = ({ product }: Props) => {
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  const navigate = useNavigate();

  /* ---------------------------------------------
     PRODUCT TYPE / AVAILABILITY
  --------------------------------------------- */

  const isDigital = product.productType === "DIGITAL";

  // Digital products are always considered available.
  const isAvailable =
    isDigital || product.stock > 0;

  /* ---------------------------------------------
     QUANTITY
  --------------------------------------------- */

  const increase = () => {
    if (isDigital) {
      setQuantity((prev) => prev + 1);
      return;
    }

    if (quantity < product.stock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  /* ---------------------------------------------
     PRICE
  --------------------------------------------- */

  const discount =
    product.discountPrice > 0 &&
    product.price > 0
      ? Math.round(
          ((product.price - product.discountPrice) /
            product.price) *
            100
        )
      : 0;

  const finalPrice =
    product.discountPrice > 0
      ? product.discountPrice
      : product.price;

  /* ---------------------------------------------
     ADD TO CART
  --------------------------------------------- */

  const addToCart = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast("Please login to add items to your cart.", {
        icon: "🔒",
        style: {
          background: "#294536",
          color: "#fff",
          border: "1px solid #294536",
        },
      });

      setTimeout(() => {
        navigate("/login");
      }, 1200);

      return;
    }

    if (!isAvailable) {
      toast.error(
        "This product is currently out of stock."
      );
      return;
    }

    try {
      setLoading(true);

      await api.post("/cart", {
        productId: product._id,
        quantity,
      });

      window.dispatchEvent(new Event("cartUpdated"));

      toast.success(
        isDigital
          ? "Digital product added to cart."
          : "Added to cart."
      );
    } catch (err: any) {
      console.log(err.response?.data);

      toast.error(
        err.response?.data?.message ||
          "Unable to add to cart."
      );
    } finally {
      setLoading(false);
    }
  };

  /* ---------------------------------------------
     BUY NOW
  --------------------------------------------- */

  const buyNow = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast("Please login to continue.", {
        icon: "🔒",
        style: {
          background: "#294536",
          color: "#fff",
          border: "1px solid #294536",
        },
      });

      setTimeout(() => {
        navigate("/login");
      }, 1200);

      return;
    }

    if (!isAvailable) {
      toast.error(
        "This product is currently out of stock."
      );
      return;
    }

    try {
      setLoading(true);

      await api.post("/cart", {
        productId: product._id,
        quantity,
      });

      window.dispatchEvent(new Event("cartUpdated"));

      navigate("/checkout");
    } catch (err: any) {
      console.log(err.response?.data);

      toast.error(
        err.response?.data?.message ||
          "Unable to process your request."
      );
    } finally {
      setLoading(false);
    }
  };

  /* ---------------------------------------------
     WISHLIST
  --------------------------------------------- */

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
        err.response?.data?.message ||
          "Unable to add to wishlist."
      );
    } finally {
      setWishlistLoading(false);
    }
  };

  /* ---------------------------------------------
     SHARE
  --------------------------------------------- */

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

      await navigator.clipboard.writeText(
        window.location.href
      );

      toast.success("Product link copied.");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="space-y-6 text-[#294536]">

      {/* =========================================
          BADGES
      ========================================== */}

      <div className="flex flex-wrap items-center gap-2">

        {isDigital && (
          <span
            className="
              inline-flex
              items-center
              gap-1.5
              border
              border-[#C9D7A7]
              bg-[#EFF5E2]
              px-3
              py-1.5
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.1em]
              text-[#536A35]
            "
          >
            <FiDownload className="h-3.5 w-3.5" />
            Digital Product
          </span>
        )}

        {product.featured && (
          <span
            className="
              inline-flex
              items-center
              gap-1.5
              border
              border-[#D8C98C]
              bg-[#FFF6D9]
              px-3
              py-1.5
              text-[10px]
              font-semibold
              uppercase
              tracking-[0.1em]
              text-[#78621D]
            "
          >
            <FiSun className="h-3.5 w-3.5" />
            Featured
          </span>
        )}

        {discount > 0 && (
          <span
            className="
              border
              border-[#D8C98C]
              bg-[#FFF1C9]
              px-3
              py-1.5
              text-[10px]
              font-bold
              uppercase
              tracking-[0.1em]
              text-[#78621D]
            "
          >
            {discount}% OFF
          </span>
        )}
      </div>

      {/* =========================================
          PRODUCT TITLE
      ========================================== */}

      <div>
        <h1
          className="
            text-3xl
            font-bold
            leading-[1.15]
            tracking-tight
            text-[#294536]
            sm:text-4xl
            lg:text-[42px]
          "
          style={{
            fontFamily: "Playfair Display, serif",
          }}
        >
          {product.name}
        </h1>

        {/* Decorative line */}
        <div className="mt-4 flex items-center gap-2">
          <span className="h-0.5 w-10 bg-[#C6A548]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#8CA15C]" />
          <span className="h-px w-16 bg-[#DDE3CF]" />
        </div>
      </div>

      {/* =========================================
          RATING & AVAILABILITY
      ========================================== */}

      <div className="flex flex-wrap items-center gap-4">

        {/* Rating */}
        <div
          className="
            inline-flex
            items-center
            gap-1.5
            border
            border-[#E1DDCB]
            bg-[#FFFDF5]
            px-3
            py-1.5
          "
        >
          <FiStar
            className="
              h-4
              w-4
              fill-[#C6A548]
              text-[#C6A548]
            "
          />

          <span className="text-sm font-semibold text-[#4F5C49]">
            {product.rating
              ? product.rating.toFixed(1)
              : "0.0"}
          </span>

          <span className="text-xs text-[#8A8F82]">
            ({product.numReviews || 0} reviews)
          </span>
        </div>

        {/* Digital availability */}
        {isDigital ? (
          <span
            className="
              inline-flex
              items-center
              gap-2
              text-xs
              font-semibold
              uppercase
              tracking-[0.08em]
              text-[#63783E]
            "
          >
            <FiDownload className="h-4 w-4" />
            Instant Download
          </span>
        ) : product.stock > 0 ? (
          <span
            className="
              inline-flex
              items-center
              gap-2
              text-xs
              font-semibold
              uppercase
              tracking-[0.08em]
              text-[#63783E]
            "
          >
            <span className="h-2 w-2 rounded-full bg-[#7F9B48]" />
            In Stock ({product.stock})
          </span>
        ) : (
          <span
            className="
              inline-flex
              items-center
              gap-2
              text-xs
              font-semibold
              uppercase
              tracking-[0.08em]
              text-[#A15D4A]
            "
          >
            <span className="h-2 w-2 rounded-full bg-[#A15D4A]" />
            Out of Stock
          </span>
        )}
      </div>

      {/* =========================================
          PRICE
      ========================================== */}

      <div className="flex items-baseline gap-3 border-y border-[#E8E7DC] py-5">

        <span
          className="
            text-3xl
            font-bold
            text-[#294536]
            sm:text-4xl
          "
        >
          ₹{finalPrice.toLocaleString("en-IN")}
        </span>

        {product.discountPrice > 0 && (
          <span
            className="
              text-lg
              font-medium
              text-[#999D91]
              line-through
            "
          >
            ₹{product.price.toLocaleString("en-IN")}
          </span>
        )}

        {discount > 0 && (
          <span
            className="
              rounded-full
              bg-[#EFF4DF]
              px-2.5
              py-1
              text-xs
              font-semibold
              text-[#60763B]
            "
          >
            Save {discount}%
          </span>
        )}
      </div>

      {/* =========================================
          SHORT DESCRIPTION
      ========================================== */}

      <p className="text-base leading-7 text-[#687162]">
        {product.shortDescription}
      </p>

      {/* =========================================
          NATURAL PRODUCT MESSAGE
      ========================================== */}

      {!isDigital && (
        <div
          className="
            flex
            items-start
            gap-3
            border
            border-[#DCE4C7]
            bg-[#F5F8EA]
            p-4
          "
        >
          <FiSun className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A548]" />

          <div>
            <p className="text-sm font-semibold text-[#294536]">
              Inspired by nature
            </p>

            <p className="mt-1 text-xs leading-5 text-[#737A70]">
              Carefully selected and crafted with a focus
              on natural wellness and everyday living.
            </p>
          </div>
        </div>
      )}

      {/* =========================================
          DIGITAL PRODUCT NOTICE
      ========================================== */}

      {isDigital && (
        <div
          className="
            flex
            items-start
            gap-3
            border
            border-[#DCE4C7]
            bg-[#F5F8EA]
            p-4
          "
        >
          <FiDownload
            className="
              mt-0.5
              h-5
              w-5
              shrink-0
              text-[#6C7E32]
            "
          />

          <div>
            <p
              className="
                text-sm
                font-semibold
                text-[#294536]
              "
            >
              Digital Download
            </p>

            <p
              className="
                mt-1
                text-xs
                leading-5
                text-[#737A70]
              "
            >
              No physical shipping is required.
              Your digital product will be available
              after your purchase is completed.
            </p>

            {product.digitalProduct?.fileType && (
              <p
                className="
                  mt-2
                  text-xs
                  font-semibold
                  uppercase
                  tracking-wider
                  text-[#64783E]
                "
              >
                Format:{" "}
                {product.digitalProduct.fileType}
              </p>
            )}
          </div>
        </div>
      )}

      {/* =========================================
          QUANTITY + ADD TO CART
      ========================================== */}

      <div className="flex flex-col gap-3 pt-2 sm:flex-row">

        {/* Quantity */}
        <div
          className="
            flex
            h-[52px]
            items-center
            justify-between
            border
            border-[#DCDCCF]
            bg-white
          "
        >
          <button
            type="button"
            onClick={decrease}
            disabled={quantity <= 1}
            className="
              flex
              h-full
              w-12
              items-center
              justify-center
              text-[#536A35]
              transition-colors
              hover:bg-[#F1F5E5]
              disabled:cursor-not-allowed
              disabled:opacity-40
            "
            aria-label="Decrease quantity"
          >
            <FiMinus className="h-4 w-4" />
          </button>

          <span className="w-10 text-center text-sm font-semibold text-[#294536]">
            {quantity}
          </span>

          <button
            type="button"
            onClick={increase}
            disabled={
              !isDigital &&
              quantity >= product.stock
            }
            className="
              flex
              h-full
              w-12
              items-center
              justify-center
              text-[#536A35]
              transition-colors
              hover:bg-[#F1F5E5]
              disabled:cursor-not-allowed
              disabled:opacity-40
            "
            aria-label="Increase quantity"
          >
            <FiPlus className="h-4 w-4" />
          </button>
        </div>

        {/* Add To Cart */}
        <button
          type="button"
          onClick={addToCart}
          disabled={loading || !isAvailable}
          className="
            flex
            h-[52px]
            flex-1
            items-center
            justify-center
            gap-2.5
            border
            border-[#294536]
            bg-[#294536]
            px-6
            text-sm
            font-semibold
            uppercase
            tracking-[0.08em]
            text-white
            transition-all
            duration-300
            hover:border-[#6C7E32]
            hover:bg-[#6C7E32]
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          <FiShoppingCart className="h-5 w-5" />

          {loading
            ? "Adding..."
            : isDigital
            ? "Add Digital Product"
            : "Add To Cart"}
        </button>
      </div>

      {/* =========================================
          BUY NOW
      ========================================== */}

      <button
        type="button"
        onClick={buyNow}
        disabled={loading || !isAvailable}
        className="
          flex
          h-[52px]
          w-full
          items-center
          justify-center
          gap-2
          border
          border-[#C6A548]
          bg-[#FFF3C9]
          px-6
          text-sm
          font-semibold
          uppercase
          tracking-[0.08em]
          text-[#66531A]
          transition-all
          duration-300
          hover:bg-[#F8E7A9]
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        {isDigital
          ? "Buy Digital Product"
          : "Buy Now"}
      </button>

      {/* =========================================
          TRUST POINTS
      ========================================== */}

      <div className="grid grid-cols-1 gap-2 border-y border-[#E8E7DC] py-4 sm:grid-cols-3">

        <div className="flex items-center gap-2 text-xs text-[#697265]">
          <FiCheck className="h-4 w-4 shrink-0 text-[#718B43]" />
          Quality checked
        </div>

        <div className="flex items-center gap-2 text-xs text-[#697265]">
          <FiSun className="h-4 w-4 shrink-0 text-[#C6A548]" />
          Nature inspired
        </div>

        <div className="flex items-center gap-2 text-xs text-[#697265]">
          <FiHeart className="h-4 w-4 shrink-0 text-[#9A6E5A]" />
          Made with care
        </div>
      </div>

      {/* =========================================
          PRODUCT METADATA
      ========================================== */}

      <div className="space-y-3 text-sm">

        <div className="flex items-center justify-between gap-4">
          <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#858B7E]">
            Product Type
          </span>

          <span className="text-right font-medium text-[#40533F]">
            {isDigital ? "Digital" : "Physical"}
          </span>
        </div>

        <div className="flex items-center justify-between gap-4">
          <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#858B7E]">
            Category
          </span>

          <span className="text-right font-medium text-[#40533F]">
            {product.category?.name || "-"}
          </span>
        </div>

        {product.festival?.name && (
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#858B7E]">
              Festival
            </span>

            <span className="text-right font-medium text-[#40533F]">
              {product.festival.name}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between gap-4">
          <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#858B7E]">
            SKU
          </span>

          <span className="text-right font-medium text-[#40533F]">
            {product.sku || "-"}
          </span>
        </div>

        {isDigital &&
          product.digitalProduct?.fileType && (
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#858B7E]">
                File Type
              </span>

              <span className="text-right font-medium text-[#40533F]">
                {product.digitalProduct.fileType}
              </span>
            </div>
          )}
      </div>

      {/* =========================================
          WISHLIST + SHARE
      ========================================== */}

      <div className="flex gap-3 pt-1">

        {/* Wishlist */}
        <button
          type="button"
          onClick={addToWishlist}
          disabled={wishlistLoading}
          className="
            flex
            h-11
            flex-1
            items-center
            justify-center
            gap-2
            border
            border-[#DCDCCF]
            bg-white
            px-4
            text-xs
            font-semibold
            uppercase
            tracking-[0.08em]
            text-[#53624F]
            transition-all
            duration-200
            hover:border-[#BFCB9F]
            hover:bg-[#F5F8EA]
            hover:text-[#536A35]
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          <FiHeart className="h-4 w-4" />

          {wishlistLoading
            ? "Adding..."
            : "Wishlist"}
        </button>

        {/* Share */}
        <button
          type="button"
          onClick={shareProduct}
          className="
            flex
            h-11
            flex-1
            items-center
            justify-center
            gap-2
            border
            border-[#DCDCCF]
            bg-white
            px-4
            text-xs
            font-semibold
            uppercase
            tracking-[0.08em]
            text-[#53624F]
            transition-all
            duration-200
            hover:border-[#BFCB9F]
            hover:bg-[#F5F8EA]
            hover:text-[#536A35]
          "
        >
          <FiShare2 className="h-4 w-4" />
          Share
        </button>
      </div>
    </div>
  );
};

export default ProductInfo;
