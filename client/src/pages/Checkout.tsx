import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import {
  FiMapPin,
  FiCheckCircle,
  FiDownload,
  FiSun,
  FiShoppingBag,
  FiTruck,
  FiChevronRight,
  FiCreditCard,
  FiClock,
  FiShield,
} from "react-icons/fi";

import api from "../services/api";
import { calculatePaymentDiscount, isDiscountEligiblePayment } from "../utils/paymentDiscount";

type PaymentOption =
  | "PREPAID"
  | "COD"
  | "ADVANCE_25_COD";

type PaymentMethod =
  | "UPI"
  | "COD"
  | "MANUAL"
  | "WHATSAPP";

interface CartItem {
  product: {
    _id: string;
    name: string;
    price: number;
    discountPrice: number;
    productType?: "PHYSICAL" | "DIGITAL";
    paymentOption?: PaymentOption;
    digitalProduct?: {
      fileType?: string;
      fileName?: string;
      fileSize?: number;
      duration?: number;
    };
    images?: {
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
  paymentMethod: "UPI" | "COD";
  note: string;
}

interface CouponValidation {
  code: string;
  title: string;
  description?: string;
  category: "DISCOUNT" | "OFFER";
  discountType: "PERCENTAGE" | "FIXED";
  value: number;
  subtotal: number;
  eligibleSubtotal: number;
  discountAmount: number;
  estimatedTotal: number;
  appliesTo?: "ALL_PRODUCTS" | "SELECTED_PRODUCTS";
  applicableProductIds?: string[];
  eligibleProductIds?: string[];
}

interface AvailableCoupon {
  _id?: string;
  code: string;
  title: string;
  description?: string;
  category: "DISCOUNT" | "OFFER";
  discountType: "PERCENTAGE" | "FIXED";
  value: number;
  minOrderAmount?: number;
  maxDiscount?: number;
  appliesTo?: "ALL_PRODUCTS" | "SELECTED_PRODUCTS";
  applicableProducts?: Array<string | { _id?: string; name?: string }>;
}

export const PAYMENT_LABELS: Record<PaymentOption, string> = {
  PREPAID: "100% Online",
  COD: "100% Cash on Delivery",
  ADVANCE_25_COD: "25% Online + 75% COD",
};

const getProductPrice = (
  product: CartItem["product"],
  paymentOption: PaymentOption
) =>
  calculatePaymentDiscount(
    product.price,
    product.discountPrice,
    paymentOption
  ).finalPrice;

const formatCurrency = (amount: number) => {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
};

const Checkout = () => {
  const navigate = useNavigate();

  const [cart, setCart] = useState<CartItem[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [loading, setLoading] = useState(true);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<CouponValidation | null>(null);
  const [availableCoupons, setAvailableCoupons] = useState<AvailableCoupon[]>([]);
  const [couponLoading, setCouponLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<CheckoutForm>({
    defaultValues: {
      paymentMethod: "UPI",
      note: "",
    },
  });

  /*
   * ============================================================
   * FETCH CHECKOUT DATA
   * ============================================================
   */

  useEffect(() => {
    const initCheckout = async () => {
      setLoading(true);
      await fetchCart();
      setLoading(false);
    };

    initCheckout();
    fetchAvailableCoupons();
  }, []);

  const fetchAvailableCoupons = async () => {
    try {
      const res = await api.get("/coupons/available");
      const data = res.data?.data;
      setAvailableCoupons(Array.isArray(data) ? data : []);
    } catch (error: any) {
      // Coupon listing is optional; customers can still enter a code manually.
      console.warn("Unable to load available coupons:", error?.response?.data || error);
    }
  };

  const applyCoupon = async (requestedCode = couponCode) => {
    const code = requestedCode.trim().toUpperCase();
    if (!code) {
      toast.error("Enter a coupon code.");
      return;
    }

    try {
      setCouponLoading(true);
      const res = await api.post("/coupons/validate", { code });
      const coupon = res.data?.data as CouponValidation | undefined;

      if (!coupon?.code || !Number.isFinite(Number(coupon.discountAmount))) {
        throw new Error("The server returned an invalid coupon response.");
      }

      setAppliedCoupon(coupon);
      setCouponCode(coupon.code);
      toast.success(`Coupon ${coupon.code} applied successfully.`);
    } catch (error: any) {
      setAppliedCoupon(null);
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Unable to apply this coupon."
      );
    } finally {
      setCouponLoading(false);
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode("");
    toast.success("Coupon removed.");
  };

  /*
   * ============================================================
   * FETCH CART
   * ============================================================
   */

  const fetchCart = async () => {
    try {
      const res = await api.get("/cart");

      const items: CartItem[] =
        res.data?.data?.items || [];

      setCart(items);

      if (items.length === 0) {
        toast.error("Your cart is empty.");
        navigate("/cart");
        return;
      }

      const physicalProduct = items.some(
        (item) =>
          item.product?.productType !== "DIGITAL"
      );

      if (physicalProduct) {
        await fetchAddresses();
      }
    } catch (err: any) {
      console.error(
        "Checkout cart error:",
        err?.response?.data || err
      );

      toast.error(
        err?.response?.data?.message ||
          "Unable to load cart."
      );
    }
  };

  /*
   * ============================================================
   * FETCH ADDRESSES
   * ============================================================
   */

  const fetchAddresses = async () => {
    try {
      const res = await api.get("/addresses");

      const list: Address[] =
        res.data?.data || [];

      setAddresses(list);

      const defaultAddress = list.find(
        (address) => address.isDefault
      );

      if (defaultAddress) {
        setSelectedAddress(defaultAddress._id);
      } else if (list.length > 0) {
        setSelectedAddress(list[0]._id);
      }
    } catch (err: any) {
      console.error(
        "Address fetch error:",
        err?.response?.data || err
      );
    }
  };

  /*
   * ============================================================
   * PRODUCT TYPE
   * ============================================================
   */

  const hasPhysicalProduct = useMemo(() => {
    return cart.some(
      (item) =>
        item.product?.productType !== "DIGITAL"
    );
  }, [cart]);

  const hasDigitalProduct = useMemo(() => {
    return cart.some(
      (item) =>
        item.product?.productType === "DIGITAL"
    );
  }, [cart]);

  const isDigitalOnly = useMemo(() => {
    return (
      cart.length > 0 &&
      !hasPhysicalProduct
    );
  }, [cart, hasPhysicalProduct]);

  /*
   * ============================================================
   * NORMALIZED CART PAYMENT OPTIONS
   *
   * Older products without paymentOption are treated as
   * PREPAID so checkout remains backward compatible.
   *
   * Digital products are always PREPAID.
   * ============================================================
   */

  const cartWithPaymentOptions = useMemo(() => {
    return cart.map((item) => {
      const isDigital =
        item.product?.productType === "DIGITAL";

      const paymentOption: PaymentOption =
        isDigital
          ? "PREPAID"
          : item.product?.paymentOption || "PREPAID";

      const price = getProductPrice(item.product, paymentOption);

      return {
        ...item,
        paymentOption,
        price,
        subtotal: price * item.quantity,
      };
    });
  }, [cart]);

  /*
   * ============================================================
   * SUBTOTAL
   * ============================================================
   */

  const subtotal = useMemo(() => {
    return cartWithPaymentOptions.reduce(
      (total, item) => total + item.subtotal,
      0
    );
  }, [cartWithPaymentOptions]);

  /*
   * ============================================================
   * SHIPPING
   *
   * Digital-only = FREE
   *
   * Physical/mixed:
   * ₹0 above ₹499
   * otherwise ₹79
   *
   * Backend should use the same shipping rule.
   * ============================================================
   */

  const shipping = useMemo(() => {
    if (isDigitalOnly) {
      return 0;
    }

    if (subtotal >= 499 || subtotal === 0) {
      return 0;
    }

    return 79;
  }, [isDigitalOnly, subtotal]);

  // Coupon discounts are restricted to PREPAID and ADVANCE_25_COD items.
  // Use the server's eligible product list when provided; otherwise support
  // ALL_PRODUCTS coupons and the applicableProductIds fallback.
  const couponEligibleProductIds = appliedCoupon
    ? appliedCoupon.eligibleProductIds?.length
      ? appliedCoupon.eligibleProductIds
      : appliedCoupon.appliesTo === "ALL_PRODUCTS"
        ? cartWithPaymentOptions.map((item) => item.product._id)
        : appliedCoupon.applicableProductIds || []
    : [];

  const couponEligibleSubtotal = appliedCoupon
    ? cartWithPaymentOptions.reduce((sum, item) => {
        const paymentEligible = isDiscountEligiblePayment(item.paymentOption);
        const productEligible = couponEligibleProductIds.includes(item.product._id);
        return paymentEligible && productEligible
          ? sum + item.subtotal
          : sum;
      }, 0)
    : 0;

  // Scale the validated coupon amount to the portion eligible for prepaid /
  // partial-payment items. The backend must enforce the same rule at order time.
  const discountAmount =
    appliedCoupon &&
    appliedCoupon.eligibleSubtotal > 0 &&
    couponEligibleSubtotal > 0
      ? Math.min(
          appliedCoupon.discountAmount,
          (appliedCoupon.discountAmount * couponEligibleSubtotal) /
            appliedCoupon.eligibleSubtotal
        )
      : 0;

  const total = Math.max(0, subtotal - discountAmount) + shipping;

  /*
   * ============================================================
   * PAYMENT BREAKDOWN
   *
   * PREPAID:
   *     100% online
   *
   * COD:
   *     100% COD
   *
   * ADVANCE_25_COD:
   *     25% online
   *     75% COD
   *
   * If every item is PREPAID, shipping is also included
   * in the online amount.
   *
   * If any COD/advance item exists, shipping remains due/COD.
   * ============================================================
   */

  const paymentBreakdown = useMemo(() => {
    let onlineAmount = 0;
    let codAmount = 0;

    cartWithPaymentOptions.forEach((item) => {
      const isCouponEligible =
        isDiscountEligiblePayment(item.paymentOption) &&
        couponEligibleProductIds.includes(item.product._id);

      const itemDiscount =
        appliedCoupon &&
        isCouponEligible &&
        couponEligibleSubtotal > 0
          ? (item.subtotal / couponEligibleSubtotal) * discountAmount
          : 0;

      const itemAmount = Math.max(0, item.subtotal - itemDiscount);

      if (item.paymentOption === "PREPAID") {
        onlineAmount += itemAmount;
      } else if (
        item.paymentOption === "COD"
      ) {
        codAmount += itemAmount;
      } else if (
        item.paymentOption ===
        "ADVANCE_25_COD"
      ) {
        const advance =
          Math.round(itemAmount * 0.25 * 100) /
          100;

        onlineAmount += advance;
        codAmount += itemAmount - advance;
      }
    });

    const allItemsPrepaid =
      cartWithPaymentOptions.length > 0 &&
      cartWithPaymentOptions.every(
        (item) =>
          item.paymentOption === "PREPAID"
      );

    const allItemsCod =
      cartWithPaymentOptions.length > 0 &&
      cartWithPaymentOptions.every(
        (item) =>
          item.paymentOption === "COD"
      );

    /*
     * Match backend behavior:
     * When everything is prepaid, shipping is
     * paid online.
     */
    if (allItemsPrepaid) {
      onlineAmount += shipping;
    } else {
      codAmount += shipping;
    }

    const grandTotal =
      onlineAmount + codAmount;

    return {
      onlineAmount: Math.round(onlineAmount),
      codAmount: Math.round(codAmount),
      grandTotal: Math.round(grandTotal),
      allItemsPrepaid,
      allItemsCod,
      hasOnlinePayment:
        onlineAmount > 0,
      hasCodPayment:
        codAmount > 0,
    };
  }, [
    cartWithPaymentOptions,
    shipping,
    appliedCoupon,
    couponEligibleProductIds,
    couponEligibleSubtotal,
    discountAmount,
  ]);

  /*
   * ============================================================
   * SELECTED PAYMENT METHOD
   *
   * If entire cart is COD, the order method is COD.
   *
   * If there is any online amount, UPI is used for the
   * online portion.
   * ============================================================
   */

  const selectedPaymentMethod: "UPI" | "COD" =
    paymentBreakdown.allItemsCod
      ? "COD"
      : "UPI";

  /*
   * ============================================================
   * SUBMIT ORDER
   * ============================================================
   */

  const onSubmit = async (
    data: CheckoutForm
  ) => {
    if (
      hasPhysicalProduct &&
      !selectedAddress
    ) {
      toast.error(
        "Please select a delivery address."
      );
      return;
    }

    /*
     * The frontend determines the method from
     * the actual cart payment requirements.
     */
    const paymentMethod: PaymentMethod =
      selectedPaymentMethod;

    try {
      const payload: {
        addressId?: string;
        paymentMethod: PaymentMethod;
        note: string;
        couponCode?: string;
      } = {
        paymentMethod,
        note: data.note || "",
      };

      if (appliedCoupon?.code && discountAmount > 0) {
        payload.couponCode = appliedCoupon.code;
      }

      if (hasPhysicalProduct) {
        payload.addressId = selectedAddress;
      }

      const res = await api.post(
        "/orders",
        payload
      );

      const responseData = res.data?.data;

      if (!responseData?.orderId) {
        throw new Error(
          "Order was created but order ID was not returned."
        );
      }

      const paymentRequired =
        Boolean(
          responseData.paymentRequired
        ) ||
        Number(
          responseData.advanceRequired || 0
        ) > 0;

      if (paymentRequired) {
        toast.success(
          `Order created. Please pay ${formatCurrency(
            Number(
              responseData.paymentAmount ||
                responseData.advanceRequired ||
                paymentBreakdown.onlineAmount
            )
          )} online.`
        );

        navigate(
          `/payment/${responseData.orderId}`
        );

        return;
      }

      /*
       * All-COD order.
       *
       * No online payment page is required.
       */
      toast.success(
        "Order placed successfully! Payment will be collected on delivery."
      );

      navigate("/profile/orders");
    } catch (err: any) {
      console.error(
        "Create order error:",
        err?.response?.data || err
      );

      toast.error(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to place order."
      );
    }
  };

  /*
   * ============================================================
   * PAYMENT OPTION BADGE
   * ============================================================
   */

  const PaymentOptionBadge = ({
    option,
  }: {
    option: PaymentOption;
  }) => {
    if (option === "PREPAID") {
      return (
        <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#E59819]/10 text-[#E59819] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#E59819]">
          <FiCreditCard size={10} />
          100% Online
        </span>
      );
    }

    if (option === "COD") {
      return (
        <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#14151B] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#9CA3AF]">
          <FiTruck size={10} />
          Cash on Delivery
        </span>
      );
    }

    return (
      <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#14151B] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#E59819]">
        <FiClock size={10} />
        25% Online + 75% COD
      </span>
    );
  };

  /*
   * ============================================================
   * LOADING
   * ============================================================
   */

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0C0D0E] px-4 py-24">
        <div className="mx-auto flex max-w-7xl items-center justify-center">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#171717] p-10 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E59819]/10 text-[#E59819]">
              <FiSun
                size={28}
                className="animate-pulse text-[#E59819]"
              />
            </div>

            <h2 className="mt-6 font-display text-2xl font-semibold text-white">
              Preparing your checkout
            </h2>

            <p className="mt-2 text-sm text-[#9CA3AF]">
              Gathering your cart and delivery
              details...
            </p>
          </div>
        </div>
      </div>
    );
  }

  /*
   * ============================================================
   * MAIN CHECKOUT
   * ============================================================
   */

  return (
    <section className="min-h-screen bg-[#0C0D0E] px-4 py-8 md:py-14">
      <div className="mx-auto max-w-7xl">

        {/* ======================================================
            HEADER
        ====================================================== */}

        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#E59819]">
            <FiShoppingBag size={14} />

            <span>Smart Kitchen</span>

            <FiChevronRight size={13} />

            <span className="text-[#9CA3AF]">
              Checkout
            </span>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#171717] p-6 shadow-sm md:p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="font-display text-3xl font-semibold text-white md:text-4xl">
                  Complete Your Order
                </h1>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#9CA3AF]">
                  Review your products, confirm
                  your delivery details, and pay
                  only the amount required online.
                </p>
              </div>

              <div className="hidden h-14 w-14 items-center justify-center rounded-full bg-[#E59819]/10 text-[#E59819] md:flex">
                <FiSun
                  size={25}
                  className="text-[#E59819]"
                />
              </div>
            </div>

            {/* Digital-only notice */}

            {isDigitalOnly && (
              <div className="mt-6 flex items-start gap-4 rounded-xl border border-white/10 bg-[#14151B] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#171717]">
                  <FiDownload
                    size={19}
                    className="text-[#C6A548]"
                  />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    Digital Order
                  </p>

                  <p className="mt-1 text-sm leading-5 text-[#9CA3AF]">
                    No delivery address or shipping
                    is required. Digital products
                    require online payment before
                    download access is provided.
                  </p>
                </div>
              </div>
            )}

            {/* Mixed cart notice */}

            {hasPhysicalProduct &&
              hasDigitalProduct && (
                <div className="mt-6 flex items-start gap-4 rounded-xl border border-white/10 bg-[#E59819]/10 text-[#E59819] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#171717]">
                    <FiSun
                      size={19}
                      className="text-[#E59819]"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white">
                      Mixed Order
                    </p>

                    <p className="mt-1 text-sm leading-5 text-[#9CA3AF]">
                      Your order contains physical
                      and digital products. A delivery
                      address is required for the
                      physical products.
                    </p>
                  </div>
                </div>
              )}
          </div>
        </div>

        {/* ======================================================
            CHECKOUT FORM
        ====================================================== */}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(340px,0.9fr)]"
        >
          {/* ====================================================
              LEFT SECTION
          ==================================================== */}

          <div className="space-y-6">

            {/* ==================================================
                DELIVERY ADDRESS
            ================================================== */}

            {hasPhysicalProduct ? (
              <div className="rounded-2xl border border-white/10 bg-[#171717] p-6 shadow-sm md:p-8">

                <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E59819]/10 text-[#E59819]">
                      <FiMapPin
                        size={20}
                        className="text-[#E59819]"
                      />
                    </div>

                    <div>
                      <h2 className="font-display text-2xl font-semibold text-white">
                        Delivery Address
                      </h2>

                      <p className="mt-1 text-sm text-[#9CA3AF]">
                        Choose where you'd like your
                        order delivered.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        "/profile/addresses"
                      )
                    }
                    className="rounded-xl border border-[#E59819] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#E59819] text-black hover:text-white"
                  >
                    Manage Addresses
                  </button>
                </div>

                {addresses.length === 0 ? (
                  <div className="mt-6 rounded-xl border border-dashed border-white/10 bg-[#171717] p-10 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#171717]">
                      <FiMapPin
                        size={25}
                        className="text-[#E59819]"
                      />
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold text-white">
                      No Address Found
                    </h3>

                    <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#9CA3AF]">
                      Add a delivery address before
                      placing your physical product
                      order.
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        navigate(
                          "/profile/addresses"
                        )
                      }
                      className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E59819] text-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#20392B]"
                    >
                      Add Address
                      <FiChevronRight size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="mt-6 grid gap-4">
                    {addresses.map((address) => {
                      const selected =
                        selectedAddress ===
                        address._id;

                      return (
                        <label
                          key={address._id}
                          className={`block cursor-pointer rounded-xl border p-5 transition ${
                            selected
                              ? "border-[#6C7E32] bg-[#E59819]/10 text-[#E59819] ring-1 ring-[#6C7E32]/20"
                              : "border-white/10 bg-[#171717] hover:border-white/20 hover:bg-[#202020]"
                          }`}
                        >
                          <div className="flex items-start gap-4">
                            <input
                              type="radio"
                              name="selectedAddress"
                              checked={selected}
                              onChange={() =>
                                setSelectedAddress(
                                  address._id
                                )
                              }
                              className="mt-1 h-4 w-4 accent-[#6C7E32]"
                            />

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="text-sm font-semibold text-white">
                                  {address.fullName}
                                </h3>

                                {address.isDefault && (
                                  <span className="rounded-full bg-[#E59819] text-black px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
                                    Default
                                  </span>
                                )}

                                {selected && (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-[#171717] px-2.5 py-1 text-[10px] font-semibold text-[#E59819]">
                                    <FiCheckCircle
                                      size={11}
                                    />
                                    Selected
                                  </span>
                                )}
                              </div>

                              <div className="mt-3 space-y-1 text-sm leading-5 text-[#9CA3AF]">
                                <p className="font-medium text-gray-300">
                                  {address.phone}
                                  {address.email &&
                                    ` • ${address.email}`}
                                </p>

                                <p>
                                  {
                                    address.addressLine1
                                  }

                                  {address.addressLine2 &&
                                    `, ${address.addressLine2}`}
                                </p>

                                {address.landmark && (
                                  <p>
                                    <span className="font-medium text-[#9CA3AF]">
                                      Landmark:
                                    </span>{" "}
                                    {
                                      address.landmark
                                    }
                                  </p>
                                )}

                                <p>
                                  {address.city},{" "}
                                  {address.state} -{" "}
                                  {address.pincode}
                                </p>

                                <p className="font-medium text-gray-300">
                                  {address.country}
                                </p>
                              </div>
                            </div>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              /* =================================================
                 DIGITAL ONLY
              ================================================= */

              <div className="rounded-2xl border border-white/10 bg-[#171717] p-6 shadow-sm md:p-8">
                <div className="rounded-xl border border-white/10 bg-[#14151B] p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#171717]">
                      <FiDownload
                        size={22}
                        className="text-[#C6A548]"
                      />
                    </div>

                    <div>
                      <h2 className="font-display text-2xl font-semibold text-white">
                        Digital Delivery
                      </h2>

                      <p className="mt-2 text-sm text-[#9CA3AF]">
                        No physical delivery is
                        required for this order.
                      </p>

                      <p className="mt-3 text-sm leading-6 text-[#9CA3AF]">
                        Digital products require
                        online payment before download
                        access is provided.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ==================================================
                PAYMENT INFORMATION
            ================================================== */}

            <div className="rounded-2xl border border-white/10 bg-[#171717] p-6 shadow-sm md:p-8">
              <div className="border-b border-white/[0.08] pb-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E59819]/10 text-[#E59819]">
                    <FiCreditCard
                      size={20}
                      className="text-[#E59819]"
                    />
                  </div>

                  <div>
                    <h2 className="font-display text-2xl font-semibold text-white">
                      Payment
                    </h2>

                    <p className="mt-1 text-sm text-[#9CA3AF]">
                      Your payment requirement is
                      calculated automatically from
                      the products in your cart.
                    </p>
                  </div>
                </div>
              </div>

              {/* Payment breakdown */}

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {paymentBreakdown.hasOnlinePayment && (
                  <div className="rounded-xl border border-white/10 bg-[#E59819]/10 text-[#E59819] p-5">
                    <div className="flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#171717]">
                        <FiCreditCard
                          size={17}
                          className="text-[#E59819]"
                        />
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-[#E59819]">
                          Pay Online Now
                        </p>

                        <p className="mt-0.5 text-xl font-bold text-white">
                          {formatCurrency(
                            paymentBreakdown.onlineAmount
                          )}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-xs leading-5 text-[#9CA3AF]">
                      This amount will be paid through
                      UPI after placing your order.
                    </p>
                  </div>
                )}

                {paymentBreakdown.hasCodPayment && (
                  <div className="rounded-xl border border-white/10 bg-[#171717] p-5">
                    <div className="flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#171717]">
                        <FiTruck
                          size={17}
                          className="text-[#9CA3AF]"
                        />
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-[#9CA3AF]">
                          Pay on Delivery
                        </p>

                        <p className="mt-0.5 text-xl font-bold text-white">
                          {formatCurrency(
                            paymentBreakdown.codAmount
                          )}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-xs leading-5 text-[#9CA3AF]">
                      This remaining amount will be
                      collected when your order is
                      delivered.
                    </p>
                  </div>
                )}
              </div>

              {/* All COD */}

              {paymentBreakdown.allItemsCod && (
                <div className="mt-5 rounded-xl border border-white/10 bg-[#E59819]/10 text-[#E59819] p-5">
                  <div className="flex items-start gap-3">
                    <FiTruck
                      size={19}
                      className="mt-0.5 shrink-0 text-[#E59819]"
                    />

                    <div>
                      <p className="text-sm font-semibold text-white">
                        Cash on Delivery
                      </p>

                      <p className="mt-1 text-sm leading-5 text-[#9CA3AF]">
                        No online payment is required.
                        Your full order amount of{" "}
                        <strong className="text-white">
                          {formatCurrency(total)}
                        </strong>{" "}
                        will be collected on delivery.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Online payment */}

              {paymentBreakdown.hasOnlinePayment && (
                <div className="mt-5 rounded-xl border border-white/10 bg-[#E59819]/10 text-[#E59819] p-5">
                  <div className="flex items-start gap-3">
                    <FiCreditCard
                      size={19}
                      className="mt-0.5 shrink-0 text-[#E59819]"
                    />

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-semibold text-white">
                          UPI Payment
                        </p>

                        <span className="rounded-full bg-[#171717] px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-[#E59819]">
                          Recommended
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-5 text-[#9CA3AF]">
                        After placing your order,
                        you'll be taken to the payment
                        page to pay{" "}
                        <strong className="text-white">
                          {formatCurrency(
                            paymentBreakdown.onlineAmount
                          )}
                        </strong>{" "}
                        online.
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {[
                          "Google Pay",
                          "PhonePe",
                          "Paytm",
                          "BHIM",
                        ].map((app) => (
                          <span
                            key={app}
                            className="rounded-lg bg-[#171717] px-3 py-1.5 text-[10px] font-semibold text-[#9CA3AF]"
                          >
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Order note */}

              <div className="mt-6">
                <label className="mb-2 block text-sm font-semibold text-white">
                  Order Note{" "}
                  <span className="font-normal text-[#9CA3AF]">
                    (Optional)
                  </span>
                </label>

                <textarea
                  rows={4}
                  {...register("note")}
                  placeholder="Add any special instructions for your order..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#171717] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-[#6C7E32] focus:ring-2 focus:ring-[#6C7E32]/10"
                />
              </div>
            </div>

            {/* ==================================================
                TRUST MESSAGE
            ================================================== */}

            <div className="rounded-2xl border border-white/10 bg-[#E59819]/10 text-[#E59819] p-5">
              <div className="flex items-start gap-3">
                <FiShield
                  size={19}
                  className="mt-0.5 shrink-0 text-[#E59819]"
                />

                <div>
                  <p className="text-sm font-semibold text-white">
                    Secure & transparent payment
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[#9CA3AF]">
                    You only pay online for products
                    configured for prepaid or advance
                    payment. Any COD balance is
                    collected at delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ====================================================
              RIGHT SECTION - ORDER SUMMARY
          ==================================================== */}

          <div className="h-fit lg:sticky lg:top-24">
            <div className="rounded-2xl border border-white/10 bg-[#171717] p-6 shadow-sm md:p-7">

              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-white">
                    Order Summary
                  </h2>

                  <p className="mt-1 text-sm text-[#9CA3AF]">
                    {cart.length}{" "}
                    {cart.length === 1
                      ? "item"
                      : "items"}
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E59819]/10 text-[#E59819]">
                  <FiShoppingBag
                    size={18}
                    className="text-[#E59819]"
                  />
                </div>
              </div>

              {/* Coupon / offer code */}
              <div className="mt-6 rounded-xl border border-white/10 bg-[#14151B] p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#242424] text-[#E59819]">
                    <FiCheckCircle size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-white">
                      Coupons & offers
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-[#9CA3AF]">
                      Apply an offer for all products or eligible selected products.
                    </p>
                  </div>
                </div>

                {appliedCoupon ? (
                  <div className="mt-4 rounded-lg border border-white/10 bg-[#171717] p-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-bold tracking-wide text-white">
                          {appliedCoupon.code}
                        </p>
                        <p className="mt-1 text-xs text-[#9CA3AF]">
                          {appliedCoupon.title}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-[#E59819]">
                          {discountAmount > 0
                            ? `You save ${formatCurrency(discountAmount)}`
                            : "This offer requires prepaid or partial payment."}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={removeCoupon}
                        className="shrink-0 rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-gray-300 hover:bg-[rgba(229,152,25,0.15)]"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    className="mt-4 flex gap-2"
                    onSubmit={(event) => {
                      event.preventDefault();
                      void applyCoupon();
                    }}
                  >
                    <input
                      value={couponCode}
                      onChange={(event) => setCouponCode(event.target.value.toUpperCase())}
                      placeholder="Enter coupon code"
                      autoComplete="off"
                      className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#171717] px-3 py-3 text-sm text-white outline-none focus:border-[#6C7E32] focus:ring-2 focus:ring-[#6C7E32]/10"
                    />
                    <button
                      type="submit"
                      disabled={couponLoading || !couponCode.trim()}
                      className="rounded-lg bg-[#E59819] text-black px-4 py-3 text-xs font-bold text-white transition hover:bg-[#385C47] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {couponLoading ? "Applying…" : "Apply"}
                    </button>
                  </form>
                )}

                {availableCoupons.length > 0 && !appliedCoupon && (
                  <div className="mt-4 space-y-2">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                      Available offers
                    </p>
                    {availableCoupons.slice(0, 3).map((coupon) => (
                      <button
                        type="button"
                        key={coupon._id || coupon.code}
                        onClick={() => {
                          setCouponCode(coupon.code);
                          void applyCoupon(coupon.code);
                        }}
                        className="flex w-full items-center justify-between gap-3 rounded-lg border border-dashed border-white/10 bg-[#171717] px-3 py-2.5 text-left transition hover:border-[#E59819] hover:bg-[#E59819]/10 text-[#E59819]"
                      >
                        <span className="min-w-0">
                          <span className="block text-xs font-bold text-white">
                            {coupon.code}
                          </span>
                          <span className="mt-0.5 block truncate text-[11px] text-[#9CA3AF]">
                            {coupon.title}
                          </span>
                        </span>
                        <span className="shrink-0 text-[11px] font-semibold text-[#E59819]">
                          {coupon.discountType === "PERCENTAGE"
                            ? `${coupon.value}% OFF`
                            : `${formatCurrency(coupon.value)} OFF`}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Products */}

              <div className="mt-6 space-y-4">
                {cartWithPaymentOptions.map(
                  (item) => {
                    const isDigital =
                      item.product
                        .productType ===
                      "DIGITAL";

                    return (
                      <div
                        key={item.product._id}
                        className="flex gap-3 border-b border-white/[0.08] pb-4"
                      >
                        {/* Image */}

                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#14151B]">
                          <img
                            src={
                              item.product.images?.[0]
                                ?.url ||
                              "https://placehold.co/80x80?text=Product"
                            }
                            alt={
                              item.product.name
                            }
                            className="h-full w-full object-cover"
                          />
                        </div>

                        {/* Details */}

                        <div className="min-w-0 flex-1">
                          <h4 className="truncate text-sm font-semibold text-white">
                            {item.product.name}
                          </h4>

                          <p className="mt-1 text-xs text-[#9CA3AF]">
                            Qty: {item.quantity}
                          </p>

                          {isDigital && (
                            <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#14151B] px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#E59819]">
                              <FiDownload
                                size={10}
                              />
                              Digital
                            </span>
                          )}

                          <PaymentOptionBadge
                            option={
                              item.paymentOption
                            }
                          />
                        </div>

                        {/* Price */}

                        <div className="shrink-0 text-right">
                          <p className="text-sm font-semibold text-white">
                            {formatCurrency(
                              item.subtotal
                            )}
                          </p>

                          <p className="mt-1 text-[10px] text-[#9CA3AF]">
                            {formatCurrency(
                              item.price
                            )}{" "}
                            each
                          </p>
                        </div>
                      </div>
                    );
                  }
                )}
              </div>

              {/* Price Details */}

              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-center justify-between text-[#9CA3AF]">
                  <span>Subtotal</span>

                  <span className="font-medium text-white">
                    {formatCurrency(subtotal)}
                  </span>
                </div>

                {appliedCoupon && discountAmount > 0 && (
                  <div className="flex items-center justify-between text-[#E59819]">
                    <span>
                      Coupon ({appliedCoupon.code})
                    </span>
                    <span className="font-semibold">
                      −{formatCurrency(discountAmount)}
                    </span>
                  </div>
                )}

                {appliedCoupon && discountAmount === 0 && (
                  <p className="rounded-lg bg-[#14151B] px-3 py-2 text-xs leading-5 text-[#E59819]">
                    This offer applies only to prepaid or partial-payment items. COD items are not eligible.
                  </p>
                )}

                <div className="flex items-center justify-between text-[#9CA3AF]">
                  <div className="flex items-center gap-2">
                    <FiTruck size={15} />

                    <span>Shipping</span>
                  </div>

                  <span className="font-medium text-white">
                    {shipping === 0
                      ? "FREE"
                      : formatCurrency(shipping)}
                  </span>
                </div>
              </div>

              {/* Shipping message */}

              {!isDigitalOnly &&
                subtotal < 499 &&
                subtotal > 0 && (
                  <div className="mt-5 rounded-xl bg-[#E59819]/10 text-[#E59819] px-4 py-3">
                    <p className="text-xs leading-5 text-gray-300">
                      Add{" "}
                      <span className="font-semibold text-white">
                        {formatCurrency(
                          499 - subtotal
                        )}
                      </span>{" "}
                      more to unlock free
                      shipping.
                    </p>
                  </div>
                )}

              {shipping === 0 &&
                !isDigitalOnly && (
                  <div className="mt-5 flex items-center gap-2 rounded-xl bg-[#E59819]/10 text-[#E59819] px-4 py-3">
                    <FiCheckCircle
                      size={15}
                      className="text-[#E59819]"
                    />

                    <p className="text-xs font-medium text-gray-300">
                      Free shipping applied to
                      your order.
                    </p>
                  </div>
                )}

              {isDigitalOnly && (
                <div className="mt-5 flex items-center gap-2 rounded-xl bg-[#14151B] px-4 py-3">
                  <FiDownload
                    size={15}
                    className="text-[#C6A548]"
                  />

                  <p className="text-xs font-medium text-[#E59819]">
                    Digital delivery — no shipping
                    charges.
                  </p>
                </div>
              )}

              {/* Payment split */}

              <div className="mt-6 rounded-xl border border-white/10 bg-[#171717] p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#9CA3AF]">
                  Payment Breakdown
                </p>

                <div className="mt-3 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#9CA3AF]">
                      Pay online
                    </span>

                    <span className="text-sm font-semibold text-white">
                      {formatCurrency(
                        paymentBreakdown.onlineAmount
                      )}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#9CA3AF]">
                      Pay on delivery
                    </span>

                    <span className="text-sm font-semibold text-white">
                      {formatCurrency(
                        paymentBreakdown.codAmount
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {/* Total */}

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                <div>
                  <p className="text-sm font-semibold text-white">
                    Grand Total
                  </p>

                  <p className="mt-1 text-xs text-[#9CA3AF]">
                    Inclusive of applicable charges
                  </p>
                </div>

                <span className="text-2xl font-semibold text-white">
                  {formatCurrency(total)}
                </span>
              </div>

              {/* Online payment amount */}

              {paymentBreakdown.hasOnlinePayment && (
                <div className="mt-5 rounded-xl bg-[#E59819]/10 text-[#E59819] px-4 py-3">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#E59819]">
                        Due now
                      </p>

                      <p className="mt-0.5 text-xs text-[#9CA3AF]">
                        Online payment
                      </p>
                    </div>

                    <p className="text-lg font-bold text-white">
                      {formatCurrency(
                        paymentBreakdown.onlineAmount
                      )}
                    </p>
                  </div>

                  {paymentBreakdown.codAmount >
                    0 && (
                    <div className="mt-2 border-t border-white/10 pt-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#9CA3AF]">
                          Remaining COD
                        </span>

                        <span className="text-xs font-semibold text-white">
                          {formatCurrency(
                            paymentBreakdown.codAmount
                          )}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* All COD amount */}

              {paymentBreakdown.allItemsCod && (
                <div className="mt-5 rounded-xl bg-[#14151B] px-4 py-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#9CA3AF]">
                        Pay on delivery
                      </p>

                      <p className="mt-0.5 text-xs text-[#9CA3AF]">
                        No online payment required
                      </p>
                    </div>

                    <p className="text-lg font-bold text-white">
                      {formatCurrency(
                        paymentBreakdown.codAmount
                      )}
                    </p>
                  </div>
                </div>
              )}

              {/* ==================================================
                  PLACE ORDER
              ================================================== */}

              <button
                type="submit"
                disabled={
                  isSubmitting ||
                  cart.length === 0 ||
                  (hasPhysicalProduct &&
                    !selectedAddress)
                }
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#E59819] text-black px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#20392B] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting ? (
                  "Creating Order..."
                ) : paymentBreakdown.hasOnlinePayment ? (
                  <>
                    <FiCreditCard size={17} />

                    Pay{" "}
                    {formatCurrency(
                      paymentBreakdown.onlineAmount
                    )}{" "}
                    Online

                    <FiChevronRight
                      size={17}
                    />
                  </>
                ) : (
                  <>
                    <FiTruck size={17} />

                    Place COD Order

                    <FiChevronRight
                      size={17}
                    />
                  </>
                )}
              </button>

              {/* Digital information */}

              {isDigitalOnly && (
                <div className="mt-4 flex items-start gap-2">
                  <FiDownload
                    size={13}
                    className="mt-0.5 shrink-0 text-[#E59819]"
                  />

                  <p className="text-[11px] leading-4 text-[#9CA3AF]">
                    Digital products require online
                    payment. After payment
                    verification, your digital product
                    will be available for download.
                  </p>
                </div>
              )}

              {/* Address information */}

              {hasPhysicalProduct &&
                !selectedAddress && (
                  <div className="mt-4 flex items-start gap-2">
                    <FiMapPin
                      size={13}
                      className="mt-0.5 shrink-0 text-[#A35B45]"
                    />

                    <p className="text-[11px] leading-4 text-[#A35B45]">
                      Please select a delivery address
                      to continue.
                    </p>
                  </div>
                )}

              {/* Payment information */}

              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <div className="flex items-center justify-center gap-2 text-xs text-[#9CA3AF]">
                  {paymentBreakdown.hasOnlinePayment ? (
                    <>
                      <FiCreditCard size={14} />

                      <span>
                        Secure UPI payment with
                        transaction verification
                      </span>
                    </>
                  ) : (
                    <>
                      <FiTruck size={14} />

                      <span>
                        Payment collected securely
                        at delivery
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Checkout;