import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiShoppingCart,
  FiStar,
  FiSun,
  FiArrowRight,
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
}

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  const [loading, setLoading] = useState(false);

  /* ---------------------------------------------
     PRODUCT TYPE / STOCK
  --------------------------------------------- */

  const isDigitalProduct = product.productType === "DIGITAL";

  // Digital products don't depend on physical stock.
  const isOutOfStock =
    !isDigitalProduct && product.stock <= 0;

  /* ---------------------------------------------
     PRICE
  --------------------------------------------- */

  const finalPrice =
    product.discountPrice > 0
      ? product.discountPrice
      : product.price;

  const discount =
    product.discountPrice > 0 &&
    product.price > 0
      ? Math.round(
          ((product.price - product.discountPrice) /
            product.price) *
            100
        )
      : 0;

  const formattedFinalPrice =
    finalPrice.toLocaleString("en-IN");

  const formattedOriginalPrice =
    product.price.toLocaleString("en-IN");

  /* ---------------------------------------------
     ADD TO CART
  --------------------------------------------- */

  const addToCart = async () => {
    if (loading || isOutOfStock) return;

    try {
      setLoading(true);

      await api.post("/cart", {
        productId: product._id,
        quantity: 1,
      });

      // Notify navbar/cart components
      window.dispatchEvent(new Event("cartUpdated"));

      toast.success("Added to cart.");
    } catch (err: any) {
      if (err.response?.status === 401) {
        toast("Please login to add items to your cart.", {
          icon: "🔒",
          style: {
            background: "#294536",
            color: "#fff",
            border: "1px solid #294536",
          },
        });

        return;
      }

      toast.error(
        err.response?.data?.message ||
          "Unable to add to cart."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <article
      className="
        group
        relative
        flex
        h-full
        flex-col
        overflow-hidden
        border
        border-[#E4E2D5]
        bg-white
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-[#C7D19E]
        hover:shadow-[0_12px_35px_rgba(55,75,45,0.12)]
      "
    >
      {/* =========================================
          PRODUCT IMAGE
      ========================================== */}

      <Link
        to={`/product/${product.slug}`}
        className="
          relative
          block
          overflow-hidden
          bg-[#F3F5E8]
        "
      >
        <div className="relative aspect-square overflow-hidden">
          <img
            src={
              product.images?.[0]?.url ||
              "https://placehold.co/600x600/F1F3E7/536A35?text=Natural+Product"
            }
            alt={product.name}
            loading="lazy"
            className="
              h-full
              w-full
              object-cover
              transition-transform
              duration-700
              ease-out
              group-hover:scale-105
            "
          />

          {/* Soft Natural Overlay */}
          <div
            className="
              pointer-events-none
              absolute
              inset-0
              bg-gradient-to-t
              from-[#294536]/20
              via-transparent
              to-transparent
            "
          />

          {/* =========================================
              FEATURED BADGE
          ========================================== */}

          {product.featured && (
            <span
              className="
                absolute
                left-3
                top-3
                inline-flex
                items-center
                gap-1.5
                border
                border-white/70
                bg-white/90
                px-3
                py-1.5
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.12em]
                text-[#536A35]
                shadow-sm
                backdrop-blur-sm
              "
            >
              <FiSun className="h-3 w-3" />
              Featured
            </span>
          )}

          {/* =========================================
              DISCOUNT BADGE
          ========================================== */}

          {discount > 0 && (
            <span
              className="
                absolute
                right-3
                top-3
                border
                border-[#D5C47B]
                bg-[#FFF4CE]
                px-3
                py-1.5
                text-[10px]
                font-bold
                uppercase
                tracking-[0.08em]
                text-[#78621D]
                shadow-sm
              "
            >
              {discount}% OFF
            </span>
          )}

          {/* =========================================
              DIGITAL PRODUCT BADGE
          ========================================== */}

          {isDigitalProduct && (
            <span
              className="
                absolute
                bottom-3
                left-3
                inline-flex
                items-center
                gap-1.5
                border
                border-white/70
                bg-[#294536]/90
                px-3
                py-1.5
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.1em]
                text-white
                shadow-sm
                backdrop-blur-sm
              "
            >
              <FiSun className="h-3 w-3" />
              Digital
            </span>
          )}

          {/* =========================================
              OUT OF STOCK
          ========================================== */}

          {isOutOfStock && (
            <div
              className="
                absolute
                inset-0
                flex
                items-center
                justify-center
                bg-[#294536]/55
                backdrop-blur-[2px]
              "
            >
              <span
                className="
                  border
                  border-white/70
                  bg-white
                  px-5
                  py-2.5
                  text-sm
                  font-bold
                  uppercase
                  tracking-[0.12em]
                  text-[#294536]
                  shadow-lg
                "
              >
                Out of Stock
              </span>
            </div>
          )}
        </div>
      </Link>

      {/* =========================================
          PRODUCT INFORMATION
      ========================================== */}

      <div
        className="
          flex
          flex-1
          flex-col
          px-4
          pb-4
          pt-4
          md:px-5
          md:pb-5
        "
      >
        {/* Rating + Natural */}
        <div className="mb-2 flex items-center justify-between">
          {/* Rating */}
          <div
            className="
              inline-flex
              items-center
              gap-1
              text-xs
              font-medium
              text-[#7A806F]
            "
          >
            <FiStar
              className="
                h-3.5
                w-3.5
                fill-[#C6A548]
                text-[#C6A548]
              "
            />

            <span>
              {product.rating
                ? product.rating.toFixed(1)
                : "0.0"}
            </span>
          </div>

          {/* Natural Indicator */}
          <span
            className="
              inline-flex
              items-center
              gap-1
              text-[10px]
              font-medium
              uppercase
              tracking-[0.1em]
              text-[#7C8A5B]
            "
          >
            <FiSun className="h-3 w-3" />
            Natural
          </span>
        </div>

        {/* =========================================
            PRODUCT TITLE
        ========================================== */}

        <Link
          to={`/product/${product.slug}`}
          className="block"
        >
          <h3
            className="
              line-clamp-2
              min-h-[44px]
              text-base
              font-semibold
              leading-6
              text-[#294536]
              transition-colors
              duration-200
              group-hover:text-[#6C7E32]
              md:text-lg
            "
          >
            {product.name}
          </h3>
        </Link>

        {/* =========================================
            PRICE
        ========================================== */}

        <div className="mt-3 flex items-baseline gap-2">
          <span
            className="
              text-xl
              font-bold
              text-[#294536]
              md:text-2xl
            "
          >
            ₹{formattedFinalPrice}
          </span>

          {product.discountPrice > 0 && (
            <span
              className="
                text-xs
                font-medium
                text-[#999D91]
                line-through
                md:text-sm
              "
            >
              ₹{formattedOriginalPrice}
            </span>
          )}
        </div>

        {/* =========================================
            BOTANICAL DIVIDER
        ========================================== */}

        <div className="my-4 flex items-center gap-2">
          <span className="h-px flex-1 bg-[#E8E7DC]" />

          <FiSun className="h-3 w-3 text-[#A6B57A]" />

          <span className="h-px flex-1 bg-[#E8E7DC]" />
        </div>

        {/* =========================================
            ADD TO CART
        ========================================== */}

        <button
          type="button"
          onClick={addToCart}
          disabled={loading || isOutOfStock}
          className="
            mt-auto
            flex
            w-full
            items-center
            justify-center
            gap-2
            border
            border-[#294536]
            bg-[#294536]
            px-4
            py-3
            text-xs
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
            disabled:hover:border-[#294536]
            disabled:hover:bg-[#294536]
            md:py-3.5
            md:text-sm
          "
        >
          <FiShoppingCart className="h-4 w-4" />

          <span>
            {loading
              ? "Adding..."
              : isOutOfStock
              ? "Sold Out"
              : isDigitalProduct
              ? "Get Digital Product"
              : "Add to Cart"}
          </span>

          {!loading && !isOutOfStock && (
            <FiArrowRight
              className="
                h-4
                w-4
                transition-transform
                duration-300
                group-hover:translate-x-0.5
              "
            />
          )}
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
