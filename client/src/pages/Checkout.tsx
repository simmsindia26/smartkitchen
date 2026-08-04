import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import api from "../services/api";

interface CartItem {
  product: {
    _id: string;
    name: string;
    price: number;
    discountPrice: number;
    images: {
      url: string;
    }[];
  };
  quantity: number;
}

interface Address {
  _id: string;
  fullName: string;
  phone: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  landmark: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  isDefault: boolean;
}

interface CheckoutForm {
  paymentMethod: "COD" | "WHATSAPP" | "MANUAL";
  note: string;
}

const Checkout = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [loading, setLoading] = useState(true);

  const {
    register,
    handleSubmit,
    watch,
    formState: { isSubmitting },
  } = useForm<CheckoutForm>({
    defaultValues: {
      paymentMethod: "COD",
      note: "",
    },
  });

  useEffect(() => {
    const initCheckout = async () => {
      setLoading(true);
      await Promise.all([fetchCart(), fetchAddresses()]);
      setLoading(false);
    };

    initCheckout();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await api.get("/cart");
      const items = res.data.data?.items || [];
      setCart(items);

      if (items.length === 0) {
        toast.error("Your cart is empty.");
        navigate("/cart");
      }
    } catch (err: any) {
      console.log(err.response?.data);
      toast.error("Unable to load cart.");
    }
  };

  const fetchAddresses = async () => {
    try {
      const res = await api.get("/addresses");
      const list = res.data.data || [];
      setAddresses(list);

      const defaultAddress = list.find((a: Address) => a.isDefault);
      if (defaultAddress) {
        setSelectedAddress(defaultAddress._id);
      } else if (list.length > 0) {
        setSelectedAddress(list[0]._id);
      }
    } catch (err: any) {
      console.log(err.response?.data);
    }
  };

  const subtotal = useMemo(() => {
    return cart.reduce(
      (total, item) =>
        total +
        (item.product.discountPrice > 0
          ? item.product.discountPrice
          : item.product.price) *
          item.quantity,
      0
    );
  }, [cart]);

  const shipping = subtotal >= 999 || subtotal === 0 ? 0 : 99;
  const total = subtotal + shipping;

  const paymentMethod = watch("paymentMethod");

  const onSubmit = async (data: CheckoutForm) => {
    if (!selectedAddress) {
      toast.error("Please select a delivery address.");
      return;
    }

    try {
      const res = await api.post("/orders", {
        addressId: selectedAddress,
        paymentMethod: data.paymentMethod,
        note: data.note || "",
      });

      toast.success("Order placed successfully!");

      if (data.paymentMethod === "WHATSAPP" && res.data.data?.whatsappUrl) {
        window.open(res.data.data.whatsappUrl, "_blank");
      }

      navigate("/profile/orders");
    } catch (err: any) {
      console.log(err.response?.data);
      toast.error(err.response?.data?.message || "Failed to place order.");
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-semibold text-gray-700">
          Preparing checkout...
        </h2>
      </div>
    );
  }

  return (
    <section className="container mx-auto px-4 py-16">
      <h1
        className="mb-12 text-5xl font-bold"
        style={{
          fontFamily: "Playfair Display",
        }}
      >
        Checkout
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid gap-12 lg:grid-cols-[2fr_1fr]"
      >
        {/* Left Section - Delivery Address & Payment Method */}
        <div className="rounded-3xl border bg-white p-8 shadow-sm">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold">Delivery Address</h2>
              <p className="mt-1 text-gray-500">
                Select your delivery destination
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/profile/addresses")}
              className="rounded-xl bg-[#315C43] px-5 py-3 font-semibold text-white hover:bg-[#264937] transition"
            >
              Manage Addresses
            </button>
          </div>

          {addresses.length === 0 ? (
            <div className="rounded-2xl border border-dashed p-10 text-center">
              <h3 className="text-xl font-semibold">No Address Found</h3>
              <p className="mt-3 text-gray-500">
                Please add a delivery address to complete your order.
              </p>
              <button
                type="button"
                onClick={() => navigate("/profile/addresses")}
                className="mt-6 rounded-xl bg-[#315C43] px-6 py-3 font-semibold text-white transition hover:bg-[#264937]"
              >
                Add Address
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {addresses.map((address) => (
                <label
                  key={address._id}
                  className={`block cursor-pointer rounded-2xl border-2 p-5 transition ${
                    selectedAddress === address._id
                      ? "border-[#315C43] bg-emerald-50/40"
                      : "border-gray-200 hover:border-[#315C43]"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <input
                      type="radio"
                      name="selectedAddress"
                      checked={selectedAddress === address._id}
                      onChange={() => setSelectedAddress(address._id)}
                      className="mt-1 text-[#315C43] focus:ring-[#315C43]"
                    />

                    <div className="flex-1 space-y-1 text-sm text-gray-700">
                      <div className="flex items-center gap-3">
                        <h3 className="font-bold text-base text-gray-900">
                          {address.fullName}
                        </h3>
                        {address.isDefault && (
                          <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-semibold text-emerald-800">
                            Default
                          </span>
                        )}
                      </div>

                      <p className="font-medium text-gray-900">
                        {address.phone} {address.email && `| ${address.email}`}
                      </p>
                      <p>
                        {address.addressLine1}
                        {address.addressLine2 && `, ${address.addressLine2}`}
                      </p>
                      {address.landmark && <p>Landmark: {address.landmark}</p>}
                      <p>
                        {address.city}, {address.state} - {address.pincode}
                      </p>
                      <p className="font-semibold">{address.country}</p>
                    </div>
                  </div>
                </label>
              ))}
            </div>
          )}

          {/* Payment Method */}
          <div className="mt-12">
            <h2 className="mb-5 text-2xl font-semibold">Payment Method</h2>

            <div className="space-y-3">
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border p-4 hover:border-gray-400 transition">
                <input
                  type="radio"
                  value="COD"
                  {...register("paymentMethod")}
                  className="text-[#315C43] focus:ring-[#315C43]"
                />
                <span className="font-medium">Cash On Delivery (COD)</span>
              </label>

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border p-4 hover:border-gray-400 transition">
                <input
                  type="radio"
                  value="WHATSAPP"
                  {...register("paymentMethod")}
                  className="text-[#315C43] focus:ring-[#315C43]"
                />
                <span className="font-medium">WhatsApp Direct Order</span>
              </label>

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border p-4 hover:border-gray-400 transition">
                <input
                  type="radio"
                  value="MANUAL"
                  {...register("paymentMethod")}
                  className="text-[#315C43] focus:ring-[#315C43]"
                />
                <span className="font-medium">Manual Bank Transfer</span>
              </label>
            </div>

            {paymentMethod === "MANUAL" && (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 text-sm text-gray-800 space-y-1">
                <h4 className="font-bold text-base text-emerald-900 mb-2">
                  Bank Details
                </h4>
                <p>
                  <span className="font-semibold">Account Name:</span> Beyond
                  Waste
                </p>
                <p>
                  <span className="font-semibold">Bank Name:</span> HDFC Bank
                </p>
                <p>
                  <span className="font-semibold">Account Number:</span>{" "}
                  50200012345678
                </p>
                <p>
                  <span className="font-semibold">IFSC Code:</span> HDFC0001234
                </p>
              </div>
            )}

            <div className="mt-8">
              <label className="mb-2 block font-semibold text-gray-900">
                Order Note (Optional)
              </label>
              <textarea
                rows={3}
                {...register("note")}
                placeholder="Special instructions for delivery..."
                className="w-full rounded-xl border p-4 focus:border-[#315C43] focus:outline-none focus:ring-1 focus:ring-[#315C43]"
              />
            </div>
          </div>
        </div>

        {/* Right Section - Order Summary */}
        <div className="h-fit rounded-3xl border bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold">Order Summary</h2>

          <div className="mt-6 space-y-4">
            {cart.map((item) => {
              const price =
                item.product.discountPrice > 0
                  ? item.product.discountPrice
                  : item.product.price;

              return (
                <div
                  key={item.product._id}
                  className="flex items-center gap-4"
                >
                  <img
                    src={
                      item.product.images?.[0]?.url ||
                      "https://placehold.co/80x80?text=Product"
                    }
                    alt={item.product.name}
                    className="h-16 w-16 rounded-xl object-cover border"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold truncate">
                      {item.product.name}
                    </h4>
                    <p className="text-sm text-gray-500">
                      Qty: {item.quantity}
                    </p>
                  </div>

                  <div className="font-semibold text-slate-900">
                    ₹{(price * item.quantity).toLocaleString("en-IN")}
                  </div>
                </div>
              );
            })}

            <hr className="my-4" />

            <div className="flex justify-between text-gray-700">
              <span>Subtotal</span>
              <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
            </div>

            <div className="flex justify-between text-gray-700">
              <span>Shipping</span>
              <strong>{shipping === 0 ? "FREE" : `₹${shipping}`}</strong>
            </div>

            <hr className="my-4" />

            <div className="flex justify-between text-xl font-bold">
              <span>Grand Total</span>
              <span className="text-[#315C43]">
                ₹{total.toLocaleString("en-IN")}
              </span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || cart.length === 0 || !selectedAddress}
              className="mt-6 w-full rounded-xl bg-[#315C43] py-4 font-semibold text-white transition hover:bg-[#264937] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? "Placing Order..." : "Place Order"}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
};

export default Checkout;