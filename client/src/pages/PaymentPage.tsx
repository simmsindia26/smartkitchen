import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  CheckCircle2,
  Copy,
  CreditCard,
  ExternalLink,
  Loader2,
  Smartphone,
} from "lucide-react";
import { toast } from "sonner";

import api from "../services/api";

interface Order {
  _id: string;
  total: number;
  subtotal: number;
  shippingCharge: number;
  discountAmount?: number;
  coupon?: {
    code?: string;
    title?: string;
    discountAmount?: number;
  };
  paymentMethod: string;
  status: string;

  payment?: {
    status: string;
    amount: number;
    paymentCode: string;
    paidAt?: string | null;
  };

  items: {
    product: string;
    name: string;
    price: number;
    quantity: number;
    subtotal: number;
    image?: string;
  }[];
}

const PaymentPage = () => {
  const { orderId } = useParams<{ orderId: string }>();

  const navigate = useNavigate();

  const [order, setOrder] = useState<Order | null>(null);

  const [loading, setLoading] = useState(true);

  const [copied, setCopied] = useState(false);

  /*
   * ==========================================================
   * YOUR UPI DETAILS
   * ==========================================================
   *
   * CHANGE THIS TO YOUR REAL UPI ID.
   *
   */

  const UPI_ID = "yourupi@bank";

  const UPI_NAME = "Smart Kitchen";

  /*
   * ==========================================================
   * LOAD ORDER
   * ==========================================================
   */

  useEffect(() => {
    if (!orderId) {
      toast.error("Order ID is missing.");

      navigate("/orders");

      return;
    }

    loadOrder();
  }, [orderId]);

  const loadOrder = async () => {
    if (!orderId) return;

    try {
      setLoading(true);

      const response = await api.get(
        `/orders/${orderId}`
      );

      const orderData = response.data?.data;

      if (!orderData) {
        throw new Error("Order not found.");
      }

      setOrder(orderData);
    } catch (error: any) {
      console.error(
        "Payment page order error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to load order."
      );

      navigate("/orders");
    } finally {
      setLoading(false);
    }
  };

  /*
   * ==========================================================
   * PAYMENT DATA
   * ==========================================================
   */

  const paymentCode =
    order?.payment?.paymentCode || "";

  const amount =
    order?.payment?.amount ??
    order?.total ??
    0;

  const paymentStatus =
    order?.payment?.status || "PENDING";

  const paymentPaid =
    paymentStatus === "PAID";

  /*
   * ==========================================================
   * UPI PAYMENT URL
   * ==========================================================
   *
   * The payment code is sent as the UPI transaction note.
   *
   * Example:
   *
   * upi://pay?
   * pa=yourupi@bank
   * &pn=Beyond%20Waste
   * &am=499.00
   * &cu=INR
   * &tn=BW-8F4K2P9M
   *
   */

  const upiUrl =
    `upi://pay?pa=${encodeURIComponent(UPI_ID)}` +
    `&pn=${encodeURIComponent(UPI_NAME)}` +
    `&am=${encodeURIComponent(
      amount.toFixed(2)
    )}` +
    `&cu=INR` +
    `&tn=${encodeURIComponent(
      paymentCode
    )}`;

  /*
   * ==========================================================
   * QR CODE
   * ==========================================================
   */

  const qrUrl =
    `https://api.qrserver.com/v1/create-qr-code/?size=320x320&data=${encodeURIComponent(
      upiUrl
    )}`;

  /*
   * ==========================================================
   * DIRECT PAY NOW
   * ==========================================================
   */

  const handlePayNow = () => {
    if (!order) {
      toast.error(
        "Order information is unavailable."
      );

      return;
    }

    if (
      !UPI_ID ||
      UPI_ID === "yourupi@bank"
    ) {
      toast.error(
        "Please configure your real UPI ID first."
      );

      return;
    }

    if (!amount || amount <= 0) {
      toast.error(
        "Invalid payment amount."
      );

      return;
    }

    if (!paymentCode) {
      toast.error(
        "Payment reference is missing."
      );

      return;
    }

    /*
     * Open UPI application.
     */

    window.location.href = upiUrl;
  };

  /*
   * ==========================================================
   * COPY PAYMENT CODE
   * ==========================================================
   */

  const copyPaymentCode = async () => {
    if (!paymentCode) {
      return;
    }

    try {
      await navigator.clipboard.writeText(
        paymentCode
      );

      setCopied(true);

      toast.success(
        "Payment reference copied."
      );

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      toast.error(
        "Unable to copy payment reference."
      );
    }
  };

  /*
   * ==========================================================
   * COPY UPI ID
   * ==========================================================
   */

  const copyUpiId = async () => {
    try {
      await navigator.clipboard.writeText(
        UPI_ID
      );

      toast.success(
        "UPI ID copied."
      );
    } catch {
      toast.error(
        "Unable to copy UPI ID."
      );
    }
  };

  /*
   * ==========================================================
   * LOADING
   * ==========================================================
   */

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[hsl(var(--paper))]">
        <Loader2
          className="h-10 w-10 animate-spin text-[hsl(var(--primary))]"
        />
      </div>
    );
  }

  /*
   * ==========================================================
   * NO ORDER
   * ==========================================================
   */

  if (!order) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[hsl(var(--paper))]">
        <p className="font-medium">
          Order not found.
        </p>
      </div>
    );
  }

  /*
   * ==========================================================
   * PAGE
   * ==========================================================
   */

  return (
    <div className="min-h-screen bg-[hsl(var(--paper))] px-4 py-10 md:px-8">
      <div className="mx-auto max-w-6xl">

        {/* ====================================================
            HEADER
        ==================================================== */}

        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center gap-2 bg-[hsl(var(--primary))] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white paper-border">
            <CreditCard size={16} />

            Secure Payment
          </div>

          <h1 className="font-display text-3xl font-black text-[hsl(var(--ink))] md:text-5xl">
            Complete Your Payment
          </h1>

          <p className="mt-3 text-[hsl(var(--ink))/0.65]">
            Pay securely using UPI.
          </p>
        </div>

        {/* ====================================================
            PAYMENT SUCCESS
        ==================================================== */}

        {paymentPaid && (
          <div className="mb-8 flex items-start gap-4 border bg-green-50 p-5 paper-border">
            <CheckCircle2
              className="mt-0.5 text-green-600"
              size={28}
            />

            <div>
              <h2 className="font-display text-lg font-bold">
                Payment Verified
              </h2>

              <p className="mt-1 text-sm text-[hsl(var(--ink))/0.7]">
                Your payment has been verified.
                Your order is confirmed.
              </p>

              {order.payment?.paidAt && (
                <p className="mt-2 text-xs text-[hsl(var(--ink))/0.5]">
                  Payment received successfully.
                </p>
              )}
            </div>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-[1fr_420px]">

          {/* ==================================================
              LEFT SIDE
          ================================================== */}

          <div className="space-y-6">

            {/* ----------------------------------------------
                PAYMENT REFERENCE
            ---------------------------------------------- */}

            <div className="bg-white p-6 paper-border shadow-paper md:p-8">
              <div className="mb-5 flex items-center justify-between gap-4">

                <div className="min-w-0">
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--ink))/0.5]">
                    Payment Reference
                  </p>

                  <h2 className="mt-1 break-all font-display text-2xl font-black">
                    {paymentCode}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={copyPaymentCode}
                  className="flex shrink-0 items-center gap-2 border bg-[hsl(var(--paper))] px-3 py-2 font-mono text-xs font-bold uppercase paper-border hover:bg-[hsl(var(--primary))] hover:text-white"
                >
                  <Copy size={15} />

                  {copied
                    ? "Copied"
                    : "Copy"}
                </button>
              </div>

              <div className="border-t pt-5">
                <p className="text-sm leading-relaxed text-[hsl(var(--ink))/0.6]">
                  This unique payment reference
                  is automatically included with
                  your UPI payment.
                </p>
              </div>
            </div>

            {/* ----------------------------------------------
                UPI PAYMENT
            ---------------------------------------------- */}

            <div className="bg-white p-6 paper-border shadow-paper md:p-8">

              <div className="mb-6 flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center bg-[hsl(var(--primary))] text-white paper-border">
                  <Smartphone size={22} />
                </div>

                <div>
                  <h2 className="font-display text-2xl font-bold">
                    Pay with UPI
                  </h2>

                  <p className="text-sm text-[hsl(var(--ink))/0.6]">
                    Pay directly from your UPI app.
                  </p>
                </div>

              </div>

              {/* ------------------------------------------
                  AMOUNT
              ------------------------------------------ */}

              <div className="mb-6 bg-[hsl(var(--paper))] p-5 text-center paper-border">

                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--ink))/0.5]">
                  Amount to Pay
                </p>

                <p className="mt-1 font-display text-4xl font-black text-[hsl(var(--primary))]">
                  ₹
                  {amount.toLocaleString(
                    "en-IN",
                    {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }
                  )}
                </p>

              </div>

              {/* ------------------------------------------
                  PAY NOW BUTTON
              ------------------------------------------ */}

              {!paymentPaid && (
                <>
                  <button
                    type="button"
                    onClick={handlePayNow}
                    className="
                      flex
                      w-full
                      items-center
                      justify-center
                      gap-3
                      bg-[hsl(var(--primary))]
                      px-6
                      py-4
                      font-mono
                      text-sm
                      font-bold
                      uppercase
                      tracking-wider
                      text-white
                      paper-border
                      shadow-paper-sm
                      transition-all
                      hover:bg-[hsl(var(--accent))]
                    "
                  >
                    <Smartphone size={21} />

                    Pay ₹
                    {amount.toLocaleString(
                      "en-IN",
                      {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      }
                    )}

                    Now

                    <ExternalLink size={18} />
                  </button>

                  <p className="mt-3 text-center text-xs leading-relaxed text-[hsl(var(--ink))/0.5]">
                    Tap to open Google Pay,
                    PhonePe, Paytm or another
                    supported UPI app.
                  </p>
                </>
              )}

              {/* ------------------------------------------
                  PAYMENT COMPLETED
              ------------------------------------------ */}

              {paymentPaid && (
                <div className="flex items-center justify-center gap-2 bg-green-50 px-5 py-4 font-mono text-sm font-bold uppercase text-green-700 paper-border">
                  <CheckCircle2 size={20} />

                  Payment Completed
                </div>
              )}

              {/* ------------------------------------------
                  OR SCAN QR
              ------------------------------------------ */}

              {!paymentPaid && (
                <>
                  <div className="my-7 flex items-center gap-3">

                    <div className="h-px flex-1 bg-[hsl(var(--ink))/0.15]" />

                    <span className="font-mono text-xs font-bold uppercase text-[hsl(var(--ink))/0.4]">
                      OR SCAN QR
                    </span>

                    <div className="h-px flex-1 bg-[hsl(var(--ink))/0.15]" />

                  </div>

                  <div className="flex flex-col items-center">

                    <div className="bg-white p-4 paper-border shadow-paper-sm">
                      <img
                        src={qrUrl}
                        alt="UPI Payment QR Code"
                        className="h-64 w-64"
                      />
                    </div>

                    <p className="mt-4 text-center text-sm font-medium">
                      Scan with Google Pay,
                      PhonePe, Paytm or another
                      UPI app.
                    </p>

                  </div>
                </>
              )}

              {/* ------------------------------------------
                  UPI ID
              ------------------------------------------ */}

              <div className="mt-6">

                <p className="mb-2 font-mono text-xs font-bold uppercase tracking-wider text-[hsl(var(--ink))/0.5]">
                  UPI ID
                </p>

                <div className="flex items-center gap-2">

                  <div className="min-w-0 flex-1 overflow-x-auto bg-[hsl(var(--paper))] px-4 py-3 font-mono font-bold paper-border">
                    {UPI_ID}
                  </div>

                  <button
                    type="button"
                    onClick={copyUpiId}
                    className="shrink-0 bg-[hsl(var(--primary))] p-3 text-white paper-border hover:bg-[hsl(var(--accent))]"
                  >
                    <Copy size={18} />
                  </button>

                </div>

              </div>
            </div>

            {/* ----------------------------------------------
                HOW TO PAY
            ---------------------------------------------- */}

            {!paymentPaid && (
              <div className="bg-[hsl(var(--ink))] p-6 text-[hsl(var(--paper))] paper-border md:p-8">

                <h2 className="font-display text-xl font-bold">
                  How to pay
                </h2>

                <ol className="mt-5 space-y-4 text-sm">

                  <li className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-[hsl(var(--mustard))] font-bold text-[hsl(var(--ink))]">
                      1
                    </span>

                    <span>
                      Tap{" "}
                      <strong>
                        Pay Now
                      </strong>{" "}
                      to open your UPI app.
                    </span>
                  </li>

                  <li className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-[hsl(var(--mustard))] font-bold text-[hsl(var(--ink))]">
                      2
                    </span>

                    <span>
                      Verify the payment amount
                      and complete the UPI payment.
                    </span>
                  </li>

                  <li className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-[hsl(var(--mustard))] font-bold text-[hsl(var(--ink))]">
                      3
                    </span>

                    <span>
                      Your payment reference{" "}
                      <strong>
                        {paymentCode}
                      </strong>{" "}
                      identifies the order.
                    </span>
                  </li>

                  <li className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-[hsl(var(--mustard))] font-bold text-[hsl(var(--ink))]">
                      4
                    </span>

                    <span>
                      Once payment is confirmed,
                      your order will be processed.
                    </span>
                  </li>

                </ol>
              </div>
            )}
          </div>

          {/* ==================================================
              RIGHT SIDE
          ================================================== */}

          <div className="space-y-6">

            {/* ----------------------------------------------
                ORDER SUMMARY
            ---------------------------------------------- */}

            <div className="bg-white p-6 paper-border shadow-paper md:p-7">

              <h2 className="mb-5 font-display text-2xl font-bold">
                Order Summary
              </h2>

              <div className="space-y-4">

                {order.items.map(
                  (item, index) => (
                    <div
                      key={`${item.product}-${index}`}
                      className="flex gap-3 border-b pb-4 last:border-b-0"
                    >
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-16 w-16 shrink-0 object-cover paper-border"
                        />
                      ) : (
                        <div className="h-16 w-16 shrink-0 bg-[hsl(var(--paper))] paper-border" />
                      )}

                      <div className="min-w-0 flex-1">

                        <p className="line-clamp-2 text-sm font-bold">
                          {item.name}
                        </p>

                        <p className="mt-1 text-xs text-[hsl(var(--ink))/0.55]">
                          Qty: {item.quantity}
                        </p>

                      </div>

                      <p className="shrink-0 font-bold">
                        ₹
                        {Number(
                          item.subtotal
                        ).toLocaleString(
                          "en-IN"
                        )}
                      </p>
                    </div>
                  )
                )}

              </div>

              <div className="mt-6 space-y-3 border-t pt-5 text-sm">

                <div className="flex justify-between">
                  <span className="text-[hsl(var(--ink))/0.6]">
                    Subtotal
                  </span>

                  <span className="font-semibold">
                    ₹
                    {order.subtotal.toLocaleString(
                      "en-IN"
                    )}
                  </span>
                </div>

                {Number(order.discountAmount || order.coupon?.discountAmount || 0) > 0 && (
                  <div className="flex justify-between text-green-700">
                    <span>
                      Coupon discount{order.coupon?.code ? ` (${order.coupon.code})` : ""}
                    </span>
                    <span className="font-semibold">
                      −₹{Number(order.discountAmount || order.coupon?.discountAmount || 0).toLocaleString("en-IN")}
                    </span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span className="text-[hsl(var(--ink))/0.6]">
                    Shipping
                  </span>

                  <span className="font-semibold">
                    {order.shippingCharge ===
                    0
                      ? "FREE"
                      : `₹${order.shippingCharge.toLocaleString(
                          "en-IN"
                        )}`}
                  </span>
                </div>

                <div className="flex justify-between border-t pt-4">

                  <span className="font-display text-lg font-bold">
                    Total
                  </span>

                  <span className="font-display text-2xl font-black text-[hsl(var(--primary))]">
                    ₹
                    {order.total.toLocaleString(
                      "en-IN"
                    )}
                  </span>

                </div>

              </div>
            </div>

            {/* ----------------------------------------------
                PAYMENT REFERENCE CARD
            ---------------------------------------------- */}

            <div className="bg-[hsl(var(--clay))] p-5 paper-border">

              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[hsl(var(--ink))/0.5]">
                Payment Reference
              </p>

              <p className="mt-1 break-all font-mono text-lg font-bold">
                {paymentCode}
              </p>

              <p className="mt-2 text-xs leading-relaxed text-[hsl(var(--ink))/0.6]">
                Keep this reference associated
                with your order.
              </p>

            </div>

            {/* ----------------------------------------------
                ORDER ID
            ---------------------------------------------- */}

            <div className="bg-[hsl(var(--clay))] p-5 paper-border">

              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[hsl(var(--ink))/0.5]">
                Order ID
              </p>

              <p className="mt-1 break-all font-mono text-sm font-bold">
                {order._id}
              </p>

            </div>

            {/* ----------------------------------------------
                BACK TO ORDERS
            ---------------------------------------------- */}

            <button
              type="button"
              onClick={() =>
                navigate("/orders")
              }
              className="w-full border bg-white px-5 py-3 font-mono text-sm font-bold uppercase tracking-wider paper-border hover:bg-[hsl(var(--ink))] hover:text-white"
            >
              View My Orders
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
