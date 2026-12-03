import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiMinus,
  FiPlus,
  FiShoppingCart,
  FiTrash2,
  FiSun,
  FiPackage,
  FiCheck,
} from "react-icons/fi";
import { toast } from "sonner";

import api from "../services/api";

interface CartItem {
  quantity: number;
  product: {
    _id: string;
    name: string;
    slug: string;
    price: number;
    images: {
      url: string;
    }[];
    productType?: "PHYSICAL" | "DIGITAL";
  };
}

const Cart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  /* ============================================================
     LOAD CART
  ============================================================ */

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      setLoading(true);

      const res = await api.get("/cart");

      setCartItems(res.data.data?.items || []);
    } catch (err: any) {
      console.error(err.response?.data);

      toast.error("Unable to load cart.");
    } finally {
      setLoading(false);
    }
  };

  /* ============================================================
     UPDATE QUANTITY
  ============================================================ */

  const updateQuantity = async (
    productId: string,
    newQuantity: number
  ) => {
    if (newQuantity < 1) return;

    const previousItems = [...cartItems];

    /* Optimistic update */
    setCartItems((prev) =>
      prev.map((item) =>
        item.product._id === productId
          ? {
              ...item,
              quantity: newQuantity,
            }
          : item
      )
    );

    setUpdatingId(productId);

    try {
      await api.put("/cart", {
        productId,
        quantity: newQuantity,
      });
    } catch (err: any) {
      console.error(err.response?.data);

      toast.error("Unable to update quantity.");

      /* Rollback */
      setCartItems(previousItems);
    } finally {
      setUpdatingId(null);
    }
  };

  /* ============================================================
     REMOVE ITEM
  ============================================================ */

  const removeItem = async (productId: string) => {
    if (!window.confirm("Remove this item from cart?")) {
      return;
    }

    const previousItems = [...cartItems];

    /* Optimistic remove */
    setCartItems((prev) =>
      prev.filter(
        (item) => item.product._id !== productId
      )
    );

    try {
      await api.delete(`/cart/${productId}`);

      toast.success("Item removed from cart.");
    } catch (err: any) {
      console.error(err.response?.data);

      toast.error("Unable to remove item.");

      /* Rollback */
      setCartItems(previousItems);
    }
  };

  /* ============================================================
     TOTALS
  ============================================================ */

  const subtotal = cartItems.reduce(
    (sum, item) =>
      sum + item.product.price * item.quantity,
    0
  );

  const shipping =
    subtotal > 999 || subtotal === 0 ? 0 : 99;

  const total = subtotal + shipping;

  /* ============================================================
     LOADING STATE
  ============================================================ */

  if (loading) {
    return (
      <main className="min-h-screen bg-[#0C0D0E]">
        <section className="container mx-auto max-w-7xl px-4 pb-20 pt-28 md:pt-36">
          <div className="mx-auto max-w-md text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E59819]/15 text-[#E59819] text-[#E59819]">
              <FiShoppingCart
                size={28}
                className="animate-pulse"
              />
            </div>

            <h1 className="mt-6 font-display text-2xl font-bold text-white">
              Loading Your Cart
            </h1>

            <p className="mt-2 text-sm text-[#9CA3AF]">
              Please wait while we retrieve your selected products.
            </p>

            <div className="mx-auto mt-6 h-1.5 w-40 overflow-hidden rounded-full bg-[#E8E7DC]">
              <div className="h-full w-1/2 animate-pulse rounded-full bg-[#E59819]" />
            </div>
          </div>
        </section>
      </main>
    );
  }

  /* ============================================================
     EMPTY CART
  ============================================================ */

  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-[#0C0D0E]">
        <section className="container mx-auto max-w-7xl px-4 pb-20 pt-24 md:pt-32">
          <div className="mx-auto max-w-xl rounded-2xl border border-white/10 bg-[#131418]/85 text-white px-6 py-16 text-center sm:px-10">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E59819]/15 text-[#E59819] text-[#E59819]">
              <FiShoppingCart size={34} />
            </div>

            <div className="mt-6 flex items-center justify-center gap-2">
              <span className="h-px w-8 bg-[#E4E2D5]" />

              <FiSun
                size={14}
                className="text-[#C6A548]"
              />

              <span className="h-px w-8 bg-[#E4E2D5]" />
            </div>

            <h2 className="mt-5 font-display text-3xl font-bold text-white">
              Your Cart is Empty
            </h2>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#9CA3AF]">
              Looks like you haven't added anything yet.
              Explore our smart kitchen appliances and cookware collection and
              find something you'll love.
            </p>

            <Link
              to="/shop"
              className="
                mt-8
                inline-flex
                items-center
                gap-2
                rounded-xl
                bg-[#E59819] text-black
                px-7
                py-3.5
                text-sm
                font-semibold
                text-white
                transition-all
                hover:bg-[#385C47]
                hover:shadow-md
              "
            >
              <FiPackage size={17} />
              Continue Shopping
              <FiArrowRight size={15} />
            </Link>
          </div>
        </section>
      </main>
    );
  }

  /* ============================================================
     MAIN CART
  ============================================================ */

  return (
    <main className="min-h-screen bg-[#0C0D0E]">
      <section className="container mx-auto max-w-7xl px-4 pb-16 pt-24 md:pb-20 md:pt-32">

        {/* ======================================================
            HEADER
        ====================================================== */}

        <div className="mb-9">
          <div className="mb-3 flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E59819]">
              Your Selection
            </span>

            <span className="h-1 w-1 rounded-full bg-[#C6A548]" />

            <span className="text-xs text-[#9CA3AF]">
              Smart Kitchen
            </span>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
                Shopping Cart
              </h1>

              <p className="mt-2 text-sm leading-6 text-[#9CA3AF]">
                Review your selected products before continuing to checkout.
              </p>
            </div>

            {/* Item Count */}
            <div className="flex w-fit items-center gap-2 rounded-full border border-white/10 bg-[#131418]/85 text-white px-4 py-2">
              <FiShoppingCart
                size={15}
                className="text-[#E59819]"
              />

              <span className="text-xs font-semibold text-[#4E5A4F]">
                {cartItems.length}{" "}
                {cartItems.length === 1 ? "Item" : "Items"}
              </span>
            </div>
          </div>

          <div className="mt-5 h-1 w-16 rounded-full bg-[#C6A548]" />
        </div>

        {/* ======================================================
            CART GRID
        ====================================================== */}

        <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)]">

          {/* ====================================================
              CART ITEMS
          ==================================================== */}

          <div className="space-y-5">
            {cartItems.map((item) => {
              const isDigital =
                item.product.productType === "DIGITAL";

              const itemTotal =
                item.product.price * item.quantity;

              return (
                <div
                  key={item.product._id}
                  className="
                    rounded-2xl
                    border
                    border-white/10
                    bg-[#131418]/85 text-white
                    p-5
                    transition-all
                    duration-200
                    hover:border-[#C8D0B2]
                    sm:p-6
                  "
                >
                  <div className="flex flex-col gap-5 sm:flex-row">

                    {/* Product Image */}
                    <div className="relative shrink-0">
                      <div className="h-28 w-full overflow-hidden rounded-xl border border-white/10 bg-[#14151B] sm:h-32 sm:w-32">
                        <img
                          src={
                            item.product.images?.[0]?.url ||
                            "https://placehold.co/400x400?text=Product"
                          }
                          alt={item.product.name}
                          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                      </div>

                      {isDigital && (
                        <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#E59819] text-black text-white shadow-sm">
                          <FiDownloadIcon />
                        </div>
                      )}
                    </div>

                    {/* Product Information */}
                    <div className="flex min-w-0 flex-1 flex-col justify-between">

                      <div>
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <Link
                              to={`/product/${item.product.slug}`}
                              className="
                                font-display
                                text-xl
                                font-bold
                                text-white
                                transition-colors
                                hover:text-[#E59819]
                              "
                            >
                              {item.product.name}
                            </Link>

                            <p className="mt-1 text-sm font-semibold text-[#E59819]">
                              ₹
                              {item.product.price.toLocaleString(
                                "en-IN"
                              )}
                            </p>
                          </div>

                          {/* Item Total */}
                          <div className="text-right">
                            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                              Item Total
                            </p>

                            <p className="mt-1 text-lg font-bold text-white">
                              ₹
                              {itemTotal.toLocaleString(
                                "en-IN"
                              )}
                            </p>
                          </div>
                        </div>

                        {/* Product Type */}
                        <div className="mt-3">
                          {isDigital ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D5E0C7] bg-[#E59819]/15 text-[#E59819] px-3 py-1 text-[10px] font-semibold text-[#5B713F]">
                              <FiDownloadIcon />
                              Digital Product
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E3D9] bg-[#14151B] px-3 py-1 text-[10px] font-semibold text-[#6F756A]">
                              <FiPackage size={11} />
                              Physical Product
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Controls */}
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">

                        {/* Quantity */}
                        <div>
                          <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                            Quantity
                          </p>

                          <div className="inline-flex items-center overflow-hidden rounded-lg border border-[#D9DCCF] bg-[#14151B]">
                            <button
                              type="button"
                              disabled={
                                updatingId ===
                                item.product._id
                              }
                              onClick={() =>
                                updateQuantity(
                                  item.product._id,
                                  item.quantity - 1
                                )
                              }
                              className="
                                flex
                                h-10
                                w-10
                                items-center
                                justify-center
                                text-[#4E5A4F]
                                transition-colors
                                hover:bg-[#E59819]/15 text-[#E59819]
                                hover:text-white
                                disabled:cursor-not-allowed
                                disabled:opacity-40
                              "
                              aria-label="Decrease quantity"
                            >
                              <FiMinus size={14} />
                            </button>

                            <span className="flex h-10 min-w-[42px] items-center justify-center border-x border-[#D9DCCF] bg-[#131418]/85 text-white px-3 text-sm font-semibold text-white">
                              {updatingId ===
                              item.product._id ? (
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#D9DCCF] border-t-[#6C7E32]" />
                              ) : (
                                item.quantity
                              )}
                            </span>

                            <button
                              type="button"
                              disabled={
                                updatingId ===
                                item.product._id
                              }
                              onClick={() =>
                                updateQuantity(
                                  item.product._id,
                                  item.quantity + 1
                                )
                              }
                              className="
                                flex
                                h-10
                                w-10
                                items-center
                                justify-center
                                text-[#4E5A4F]
                                transition-colors
                                hover:bg-[#E59819]/15 text-[#E59819]
                                hover:text-white
                                disabled:cursor-not-allowed
                                disabled:opacity-40
                              "
                              aria-label="Increase quantity"
                            >
                              <FiPlus size={14} />
                            </button>
                          </div>
                        </div>

                        {/* Remove */}
                        <button
                          type="button"
                          onClick={() =>
                            removeItem(item.product._id)
                          }
                          className="
                            inline-flex
                            items-center
                            gap-1.5
                            rounded-lg
                            border
                            border-[#E7C6BD]
                            bg-[#181920]
                            px-3.5
                            py-2.5
                            text-xs
                            font-semibold
                            text-[#945342]
                            transition-all
                            hover:border-[#D9AFA4]
                            hover:bg-[rgba(229,152,25,0.15)]
                          "
                        >
                          <FiTrash2 size={14} />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ====================================================
              ORDER SUMMARY
          ==================================================== */}

          <aside className="h-fit lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#131418]/85 text-white">

              {/* Summary Header */}
              <div className="border-b border-white/[0.08] px-6 py-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E59819]/15 text-[#E59819] text-[#E59819]">
                    <FiShoppingCart size={17} />
                  </div>

                  <div>
                    <h2 className="font-display text-xl font-bold text-white">
                      Order Summary
                    </h2>

                    <p className="mt-0.5 text-xs text-[#9CA3AF]">
                      Your current selection
                    </p>
                  </div>
                </div>
              </div>

              {/* Summary Content */}
              <div className="p-6">
                <div className="space-y-4">

                  <div className="flex justify-between text-sm">
                    <span className="text-[#9CA3AF]">
                      Subtotal
                    </span>

                    <span className="font-semibold text-[#4E5A4F]">
                      ₹
                      {subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-[#9CA3AF]">
                      Shipping
                    </span>

                    <span
                      className={
                        shipping === 0
                          ? "font-semibold text-[#E59819]"
                          : "font-semibold text-[#4E5A4F]"
                      }
                    >
                      {shipping === 0
                        ? "FREE"
                        : `₹${shipping.toLocaleString(
                            "en-IN"
                          )}`}
                    </span>
                  </div>

                  {/* Free Shipping Message */}
                  {subtotal > 0 && subtotal < 999 && (
                    <div className="rounded-lg border border-[#E5E7D9] bg-[#E59819]/15 text-[#E59819] px-3 py-2.5">
                      <p className="text-xs leading-5 text-[#5B713F]">
                        Add ₹
                        {(999 - subtotal).toLocaleString(
                          "en-IN"
                        )}{" "}
                        more to unlock free shipping.
                      </p>
                    </div>
                  )}

                  {subtotal >= 999 && (
                    <div className="flex items-center gap-2 rounded-lg border border-[#D8E1C8] bg-[#E59819]/15 text-[#E59819] px-3 py-2.5">
                      <FiCheck
                        size={14}
                        className="text-[#E59819]"
                      />

                      <p className="text-xs font-semibold text-[#5B713F]">
                        You qualify for free shipping.
                      </p>
                    </div>
                  )}

                  <div className="border-t border-white/[0.08] pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-white">
                        Total
                      </span>

                      <span className="text-2xl font-bold text-white">
                        ₹
                        {total.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Checkout */}
                <Link
                  to="/checkout"
                  className="
                    mt-6
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-[#E59819] text-black
                    py-3.5
                    text-sm
                    font-semibold
                    text-white
                    transition-all
                    hover:bg-[#385C47]
                    hover:shadow-md
                  "
                >
                  Proceed to Checkout
                  <FiArrowRight size={16} />
                </Link>

                {/* Continue Shopping */}
                <Link
                  to="/shop"
                  className="
                    mt-4
                    flex
                    items-center
                    justify-center
                    gap-1.5
                    text-xs
                    font-semibold
                    text-[#E59819]
                    transition-colors
                    hover:text-white
                  "
                >
                  Continue Shopping
                  <FiArrowRight size={13} />
                </Link>
              </div>

              {/* Natural Accent */}
              <div className="flex items-center justify-center gap-3 border-t border-white/[0.08] bg-[#14151B] px-6 py-4">
                <span className="h-px w-8 bg-[#E4E2D5]" />

                <FiSun
                  size={13}
                  className="text-[#C6A548]"
                />

                <span className="h-px w-8 bg-[#E4E2D5]" />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
};

/* ============================================================
   SMALL DIGITAL DOWNLOAD ICON
   ============================================================ */

const FiDownloadIcon = () => {
  return <FiArrowRight size={11} className="rotate-90" />;
};

export default Cart;