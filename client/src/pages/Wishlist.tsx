
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiHeart,
  FiShoppingCart,
  FiTrash2,
  FiRefreshCw,
  FiArrowRight,
  FiAlertCircle,
} from "react-icons/fi";
import api from "../services/api";

interface WishlistProduct {
  _id: string;
  name: string;
  slug: string;
  images?: Array<string | { url?: string; secure_url?: string }>;
  image?: string;
  price?: number;
  mrp?: number;
  discountPrice?: number;
  stock?: number;
  category?: {
    name?: string;
    slug?: string;
  };
}

interface WishlistData {
  _id?: string;
  products: WishlistProduct[];
}

const getProductImage = (product: WishlistProduct) => {
  const firstImage = product.images?.[0];

  if (typeof firstImage === "string") return firstImage;

  return (
    firstImage?.url ||
    firstImage?.secure_url ||
    product.image ||
    ""
  );
};

const getProductPrice = (product: WishlistProduct) =>
  Number(product.discountPrice ?? product.price ?? 0);

const getProductMrp = (product: WishlistProduct) =>
  Number(product.mrp ?? product.price ?? 0);

const Wishlist = () => {
  const [wishlist, setWishlist] = useState<WishlistProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [addingId, setAddingId] = useState<string | null>(null);
  const [clearing, setClearing] = useState(false);

  const loadWishlist = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/wishlist");

      const data: WishlistData | undefined =
        response.data?.data;

      setWishlist(
        Array.isArray(data?.products) ? data.products : []
      );
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          "Unable to load your wishlist. Please log in and try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWishlist();
  }, [loadWishlist]);

  const removeProduct = async (productId: string) => {
    setRemovingId(productId);
    setError("");
    setMessage("");

    try {
      await api.delete(`/wishlist/${productId}`);

      setWishlist((current) =>
        current.filter((product) => product._id !== productId)
      );

      setMessage("Product removed from your wishlist.");

      window.dispatchEvent(new Event("wishlistUpdated"));
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          "Unable to remove this product."
      );
    } finally {
      setRemovingId(null);
    }
  };

  const clearWishlist = async () => {
    if (wishlist.length === 0) return;

    const confirmed = window.confirm(
      "Are you sure you want to clear your entire wishlist?"
    );

    if (!confirmed) return;

    setClearing(true);
    setError("");
    setMessage("");

    try {
      await api.delete("/wishlist");

      setWishlist([]);
      setMessage("Your wishlist has been cleared.");

      window.dispatchEvent(new Event("wishlistUpdated"));
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          "Unable to clear your wishlist."
      );
    } finally {
      setClearing(false);
    }
  };

  const addToCart = async (product: WishlistProduct) => {
    setAddingId(product._id);
    setError("");
    setMessage("");

    try {
      // Adjust this payload if your existing cart API uses
      // a different request structure.
      await api.post("/cart", {
        productId: product._id,
        quantity: 1,
      });

      setMessage(`${product.name} added to your cart.`);

      window.dispatchEvent(new Event("cartUpdated"));
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          "Unable to add this product to your cart."
      );
    } finally {
      setAddingId(null);
    }
  };

  if (loading) {
    return (
      <section className="container mx-auto min-h-[60vh] px-4 py-16">
        <div className="flex min-h-[40vh] flex-col items-center justify-center text-center">
          <FiRefreshCw className="animate-spin text-[#E59819]" size={30} />
          <p className="mt-4 text-sm text-gray-500">
            Loading your wishlist...
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="container mx-auto min-h-[60vh] px-4 py-12 sm:py-16">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
        <div>
          <p className="font-semibold uppercase tracking-[0.2em] text-[#E59819]">
            Saved Products
          </p>

          <h1
            className="mt-3 text-4xl font-bold text-white sm:text-5xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            My Wishlist
          </h1>

          <p className="mt-3 text-sm text-gray-500 sm:text-base">
            Keep your favourite finds close for later.
          </p>
        </div>

        {wishlist.length > 0 && (
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-[#EAF0E6] px-4 py-2 text-sm font-semibold text-[#E59819]">
              {wishlist.length}{" "}
              {wishlist.length === 1 ? "item" : "items"}
            </span>

            <button
              type="button"
              onClick={clearWishlist}
              disabled={clearing}
              className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
            >
              <FiTrash2 />
              {clearing ? "Clearing..." : "Clear all"}
            </button>
          </div>
        )}
      </div>

      {/* Error message */}
      {error && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <FiAlertCircle className="mt-0.5 shrink-0" />
          <span>{error}</span>

          <button
            type="button"
            onClick={() => setError("")}
            className="ml-auto"
            aria-label="Dismiss error"
          >
            ×
          </button>
        </div>
      )}

      {/* Success message */}
      {message && (
        <div
          role="status"
          className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800"
        >
          {message}
        </div>
      )}

      {/* Empty state */}
      {wishlist.length === 0 ? (
        <div className="rounded-3xl border border-[#E6E8DF] bg-white px-5 py-16 text-center sm:px-10 sm:py-20">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#EAF0E6]">
            <FiHeart size={36} className="text-[#E59819]" />
          </div>

          <h2
            className="mt-6 text-3xl font-semibold text-white"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Your Wishlist is Empty
          </h2>

          <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-gray-500 sm:text-base">
            Save your favourite eco-friendly products and discover
            them whenever you're ready to shop.
          </p>

          <Link
            to="/shop"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#0E0F13] px-7 py-3.5 font-semibold text-white transition hover:bg-[#244833]"
          >
            Browse Products
            <FiArrowRight />
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {wishlist.map((product) => {
            const image = getProductImage(product);
            const price = getProductPrice(product);
            const mrp = getProductMrp(product);
            const hasDiscount = mrp > price && price > 0;

            return (
              <article
                key={product._id}
                className="group overflow-hidden rounded-3xl border border-[#E6E8DF] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Product image */}
                <div className="relative overflow-hidden bg-[#F5F4ED]">
                  <Link
                    to={`/product/${product.slug}`}
                    className="block"
                  >
                    {image ? (
                      <img
                        src={image}
                        alt={product.name}
                        loading="lazy"
                        className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex aspect-square items-center justify-center">
                        <FiHeart size={48} className="text-[#A9B5A3]" />
                      </div>
                    )}
                  </Link>

                  {hasDiscount && (
                    <span className="absolute left-4 top-4 rounded-full bg-[#0E0F13] px-3 py-1.5 text-xs font-semibold text-white">
                      {Math.round(((mrp - price) / mrp) * 100)}% OFF
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => removeProduct(product._id)}
                    disabled={removingId === product._id}
                    aria-label={`Remove ${product.name} from wishlist`}
                    title="Remove from wishlist"
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-red-500 shadow-md transition hover:bg-red-50 disabled:opacity-50"
                  >
                    {removingId === product._id ? (
                      <FiRefreshCw className="animate-spin" />
                    ) : (
                      <FiTrash2 />
                    )}
                  </button>
                </div>

                {/* Product information */}
                <div className="p-5 sm:p-6">
                  {product.category?.name && (
                    <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[#7B8976]">
                      {product.category.name}
                    </p>
                  )}

                  <Link to={`/product/${product.slug}`}>
                    <h3 className="line-clamp-2 text-xl font-semibold text-white transition hover:text-[#54775B]">
                      {product.name}
                    </h3>
                  </Link>

                  <div className="mt-4 flex flex-wrap items-baseline gap-3">
                    <span className="text-2xl font-bold text-[#E59819]">
                      ₹{price.toLocaleString("en-IN")}
                    </span>

                    {hasDiscount && (
                      <span className="text-sm text-gray-400 line-through">
                        ₹{mrp.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>

                  <div className="mt-6 flex gap-3">
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      disabled={addingId === product._id}
                      className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-xl bg-[#0E0F13] px-3 py-3 text-sm font-semibold text-white transition hover:bg-[#244833] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {addingId === product._id ? (
                        <FiRefreshCw className="animate-spin" />
                      ) : (
                        <FiShoppingCart />
                      )}

                      {addingId === product._id
                        ? "Adding..."
                        : "Add to Cart"}
                    </button>

                    <button
                      type="button"
                      onClick={() => removeProduct(product._id)}
                      disabled={removingId === product._id}
                      aria-label={`Remove ${product.name}`}
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-red-200 text-red-500 transition hover:bg-red-50 disabled:opacity-50"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default Wishlist;
