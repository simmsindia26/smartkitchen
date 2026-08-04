import { useEffect, useState } from "react";
import { FiArrowRight, FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { Link } from "react-router-dom";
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
  };
}

const Cart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      setLoading(true);
      const res = await api.get("/cart");
      setCartItems(res.data.data?.items || []);
    } catch (err: any) {
      console.log(err.response?.data);
      toast.error("Unable to load cart.");
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId: string, newQuantity: number) => {
    if (newQuantity < 1) return;

    const previousItems = [...cartItems];

    // Optimistically update state
    setCartItems((prev) =>
      prev.map((item) =>
        item.product._id === productId
          ? { ...item, quantity: newQuantity }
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
      console.log(err.response?.data);
      toast.error("Unable to update quantity.");
      // Rollback on failure
      setCartItems(previousItems);
    } finally {
      setUpdatingId(null);
    }
  };

  const removeItem = async (productId: string) => {
    if (!window.confirm("Remove this item from cart?")) return;

    const previousItems = [...cartItems];

    // Optimistically remove item
    setCartItems((prev) =>
      prev.filter((item) => item.product._id !== productId)
    );

    try {
      await api.delete(`/cart/${productId}`);
      toast.success("Item removed.");
    } catch (err: any) {
      console.log(err.response?.data);
      toast.error("Unable to remove item.");
      // Rollback on failure
      setCartItems(previousItems);
    }
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const shipping = subtotal > 999 || subtotal === 0 ? 0 : 99;
  const total = subtotal + shipping;

  return (
    <section className="container mx-auto px-4 py-16">
      <div className="mb-10">
        <h1
          className="text-5xl font-bold"
          style={{
            fontFamily: "Playfair Display",
          }}
        >
          Shopping Cart
        </h1>
        <p className="mt-3 text-gray-500">
          Review your products before checkout.
        </p>
      </div>

      {loading ? (
        <div className="rounded-3xl border bg-white p-20 text-center">
          <h2 className="text-3xl font-semibold">Loading Cart...</h2>
        </div>
      ) : cartItems.length === 0 ? (
        <div className="rounded-3xl border bg-white p-20 text-center">
          <h2 className="text-3xl font-semibold">Your cart is empty</h2>
          <p className="mt-4 text-gray-500">
            Looks like you haven't added anything yet.
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-flex rounded-xl bg-[#315C43] px-8 py-4 font-semibold text-white transition hover:bg-[#264936]"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-6">
            {cartItems.map((item) => (
              <div
                key={item.product._id}
                className="flex flex-col gap-6 rounded-3xl border bg-white p-6 md:flex-row"
              >
                <img
                  src={
                    item.product.images?.[0]?.url ||
                    "https://placehold.co/400x400?text=Product"
                  }
                  alt={item.product.name}
                  className="h-40 w-full rounded-2xl object-cover md:w-40"
                />

                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <Link to={`/products/${item.product.slug}`}>
                      <h3 className="text-2xl font-semibold hover:text-[#315C43] transition-colors">
                        {item.product.name}
                      </h3>
                    </Link>
                    <p className="mt-2 text-xl font-bold text-[#315C43]">
                      ₹{item.product.price.toLocaleString("en-IN")}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
                    <div className="flex items-center rounded-xl border">
                      <button
                        disabled={updatingId === item.product._id}
                        onClick={() =>
                          updateQuantity(item.product._id, item.quantity - 1)
                        }
                        className="p-3 disabled:opacity-50 hover:bg-gray-50 rounded-l-xl transition"
                        aria-label="Decrease quantity"
                      >
                        <FiMinus />
                      </button>

                      <span className="px-6 font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        disabled={updatingId === item.product._id}
                        onClick={() =>
                          updateQuantity(item.product._id, item.quantity + 1)
                        }
                        className="p-3 disabled:opacity-50 hover:bg-gray-50 rounded-r-xl transition"
                        aria-label="Increase quantity"
                      >
                        <FiPlus />
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(item.product._id)}
                      className="flex items-center gap-2 text-red-500 hover:text-red-700 transition"
                    >
                      <FiTrash2 />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="h-fit rounded-3xl border bg-white p-8">
            <h2 className="text-3xl font-bold">Order Summary</h2>

            <div className="mt-8 space-y-5">
              <div className="flex justify-between text-slate-700">
                <span>Subtotal</span>
                <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
              </div>

              <div className="flex justify-between text-slate-700">
                <span>Shipping</span>
                <strong>
                  {shipping === 0 ? "Free" : `₹${shipping}`}
                </strong>
              </div>

              <hr />

              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <strong className="text-[#315C43]">
                  ₹{total.toLocaleString("en-IN")}
                </strong>
              </div>
            </div>

            <Link
              to="/checkout"
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-[#315C43] py-4 font-semibold text-white transition hover:bg-[#264936]"
            >
              Proceed to Checkout
              <FiArrowRight />
            </Link>

            <Link
              to="/shop"
              className="mt-4 block text-center font-semibold text-[#315C43] hover:underline"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      )}
    </section>
  );
};

export default Cart;