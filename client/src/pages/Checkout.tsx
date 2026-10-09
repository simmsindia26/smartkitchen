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

const PAYMENT_LABELS: Record<PaymentOption, string> = {
  PREPAID: "100% Online",
  COD: "100% Cash on Delivery",
  ADVANCE_25_COD: "25% Online + 75% COD",
};

const getProductPrice = (product: CartItem["product"]) => {
  return product.discountPrice > 0
    ? product.discountPrice
    : product.price;
};

const formatCurrency = (amount: number) => {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
};

const Checkout = () => {
  const navigate = useNavigate();

  const [cart, setCart] = useState<CartItem[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [loading, setLoading] = useState(true);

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
  }, []);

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
          : item.product?.paymentOption ||
            "PREPAID";

      return {
        ...item,
        paymentOption,
        price: getProductPrice(item.product),
        subtotal:
          getProductPrice(item.product) *
          item.quantity,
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

  const total = subtotal + shipping;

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
      const itemAmount = item.subtotal;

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
  }, [cartWithPaymentOptions, shipping]);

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
      } = {
        paymentMethod,
        note: data.note || "",
      };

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

      navigate("/orders");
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
        <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#F5F8EA] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#5F722B]">
          <FiCreditCard size={10} />
          100% Online
        </span>
      );
    }

    if (option === "COD") {
      return (
        <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#F3F4EE] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#596052]">
          <FiTruck size={10} />
          Cash on Delivery
        </span>
      );
    }

    return (
      <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#FBF6DF] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#927A20]">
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
      <div className="min-h-screen bg-[#FFFDF5] px-4 py-24">
        <div className="mx-auto flex max-w-7xl items-center justify-center">
          <div className="w-full max-w-md rounded-2xl border border-[#E4E2D5] bg-white p-10 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F8EA]">
              <FiSun
                size={28}
                className="animate-pulse text-[#6C7E32]"
              />
            </div>

            <h2 className="mt-6 font-display text-2xl font-semibold text-[#294536]">
              Preparing your checkout
            </h2>

            <p className="mt-2 text-sm text-[#737A70]">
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
    <section className="min-h-screen bg-[#FFFDF5] px-4 py-8 md:py-14">
      <div className="mx-auto max-w-7xl">

        {/* ======================================================
            HEADER
        ====================================================== */}

        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#6C7E32]">
            <FiShoppingBag size={14} />

            <span>WellDigit</span>

            <FiChevronRight size={13} />

            <span className="text-[#858B7E]">
              Checkout
            </span>
          </div>

          <div className="rounded-2xl border border-[#E4E2D5] bg-white p-6 shadow-sm md:p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="font-display text-3xl font-semibold text-[#294536] md:text-4xl">
                  Complete Your Order
                </h1>

                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#737A70]">
                  Review your products, confirm
                  your delivery details, and pay
                  only the amount required online.
                </p>
              </div>

              <div className="hidden h-14 w-14 items-center justify-center rounded-full bg-[#F5F8EA] md:flex">
                <FiSun
                  size={25}
                  className="text-[#6C7E32]"
                />
              </div>
            </div>

            {/* Digital-only notice */}

            {isDigitalOnly && (
              <div className="mt-6 flex items-start gap-4 rounded-xl border border-[#E8DDAF] bg-[#FBF6DF] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white">
                  <FiDownload
                    size={19}
                    className="text-[#C6A548]"
                  />
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#294536]">
                    Digital Order
                  </p>

                  <p className="mt-1 text-sm leading-5 text-[#737A70]">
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
                <div className="mt-6 flex items-start gap-4 rounded-xl border border-[#DDE5C8] bg-[#F5F8EA] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white">
                    <FiSun
                      size={19}
                      className="text-[#6C7E32]"
                    />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-[#294536]">
                      Mixed Order
                    </p>

                    <p className="mt-1 text-sm leading-5 text-[#737A70]">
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
              <div className="rounded-2xl border border-[#E4E2D5] bg-white p-6 shadow-sm md:p-8">

                <div className="flex flex-col gap-4 border-b border-[#E8E7DC] pb-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5F8EA]">
                      <FiMapPin
                        size={20}
                        className="text-[#6C7E32]"
                      />
                    </div>

                    <div>
                      <h2 className="font-display text-2xl font-semibold text-[#294536]">
                        Delivery Address
                      </h2>

                      <p className="mt-1 text-sm text-[#737A70]">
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
                    className="rounded-xl border border-[#294536] px-4 py-2.5 text-sm font-semibold text-[#294536] transition hover:bg-[#294536] hover:text-white"
                  >
                    Manage Addresses
                  </button>
                </div>

                {addresses.length === 0 ? (
                  <div className="mt-6 rounded-xl border border-dashed border-[#D8DACB] bg-[#F9FAF2] p-10 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white">
                      <FiMapPin
                        size={25}
                        className="text-[#6C7E32]"
                      />
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold text-[#294536]">
                      No Address Found
                    </h3>

                    <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#737A70]">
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
                      className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#294536] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#20392B]"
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
                              ? "border-[#6C7E32] bg-[#F5F8EA] ring-1 ring-[#6C7E32]/20"
                              : "border-[#E4E2D5] bg-white hover:border-[#C8CFB0] hover:bg-[#FBFCF7]"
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
                                <h3 className="text-sm font-semibold text-[#294536]">
                                  {address.fullName}
                                </h3>

                                {address.isDefault && (
                                  <span className="rounded-full bg-[#294536] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
                                    Default
                                  </span>
                                )}

                                {selected && (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-semibold text-[#6C7E32]">
                                    <FiCheckCircle
                                      size={11}
                                    />
                                    Selected
                                  </span>
                                )}
                              </div>

                              <div className="mt-3 space-y-1 text-sm leading-5 text-[#737A70]">
                                <p className="font-medium text-[#4F594C]">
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
                                    <span className="font-medium text-[#596052]">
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

                                <p className="font-medium text-[#4F594C]">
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

              <div className="rounded-2xl border border-[#E4E2D5] bg-white p-6 shadow-sm md:p-8">
                <div className="rounded-xl border border-[#E8DDAF] bg-[#FBF6DF] p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white">
                      <FiDownload
                        size={22}
                        className="text-[#C6A548]"
                      />
                    </div>

                    <div>
                      <h2 className="font-display text-2xl font-semibold text-[#294536]">
                        Digital Delivery
                      </h2>

                      <p className="mt-2 text-sm text-[#737A70]">
                        No physical delivery is
                        required for this order.
                      </p>

                      <p className="mt-3 text-sm leading-6 text-[#737A70]">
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

            <div className="rounded-2xl border border-[#E4E2D5] bg-white p-6 shadow-sm md:p-8">
              <div className="border-b border-[#E8E7DC] pb-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5F8EA]">
                    <FiCreditCard
                      size={20}
                      className="text-[#6C7E32]"
                    />
                  </div>

                  <div>
                    <h2 className="font-display text-2xl font-semibold text-[#294536]">
                      Payment
                    </h2>

                    <p className="mt-1 text-sm text-[#737A70]">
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
                  <div className="rounded-xl border border-[#C8D5B2] bg-[#F5F8EA] p-5">
                    <div className="flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white">
                        <FiCreditCard
                          size={17}
                          className="text-[#6C7E32]"
                        />
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-[#6C7E32]">
                          Pay Online Now
                        </p>

                        <p className="mt-0.5 text-xl font-bold text-[#294536]">
                          {formatCurrency(
                            paymentBreakdown.onlineAmount
                          )}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-xs leading-5 text-[#737A70]">
                      This amount will be paid through
                      UPI after placing your order.
                    </p>
                  </div>
                )}

                {paymentBreakdown.hasCodPayment && (
                  <div className="rounded-xl border border-[#E4E2D5] bg-[#FAFAF5] p-5">
                    <div className="flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white">
                        <FiTruck
                          size={17}
                          className="text-[#596052]"
                        />
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-[#596052]">
                          Pay on Delivery
                        </p>

                        <p className="mt-0.5 text-xl font-bold text-[#294536]">
                          {formatCurrency(
                            paymentBreakdown.codAmount
                          )}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-xs leading-5 text-[#737A70]">
                      This remaining amount will be
                      collected when your order is
                      delivered.
                    </p>
                  </div>
                )}
              </div>

              {/* All COD */}

              {paymentBreakdown.allItemsCod && (
                <div className="mt-5 rounded-xl border border-[#DDE5C8] bg-[#F5F8EA] p-5">
                  <div className="flex items-start gap-3">
                    <FiTruck
                      size={19}
                      className="mt-0.5 shrink-0 text-[#6C7E32]"
                    />

                    <div>
                      <p className="text-sm font-semibold text-[#294536]">
                        Cash on Delivery
                      </p>

                      <p className="mt-1 text-sm leading-5 text-[#737A70]">
                        No online payment is required.
                        Your full order amount of{" "}
                        <strong className="text-[#294536]">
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
                <div className="mt-5 rounded-xl border border-[#C8D5B2] bg-[#F5F8EA] p-5">
                  <div className="flex items-start gap-3">
                    <FiCreditCard
                      size={19}
                      className="mt-0.5 shrink-0 text-[#6C7E32]"
                    />

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-semibold text-[#294536]">
                          UPI Payment
                        </p>

                        <span className="rounded-full bg-white px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-[#6C7E32]">
                          Recommended
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-5 text-[#737A70]">
                        After placing your order,
                        you'll be taken to the payment
                        page to pay{" "}
                        <strong className="text-[#294536]">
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
                            className="rounded-lg bg-white px-3 py-1.5 text-[10px] font-semibold text-[#596052]"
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
                <label className="mb-2 block text-sm font-semibold text-[#294536]">
                  Order Note{" "}
                  <span className="font-normal text-[#858B7E]">
                    (Optional)
                  </span>
                </label>

                <textarea
                  rows={4}
                  {...register("note")}
                  placeholder="Add any special instructions for your order..."
                  className="w-full resize-none rounded-xl border border-[#E4E2D5] bg-[#FCFCF7] px-4 py-3 text-sm text-[#294536] outline-none transition placeholder:text-[#A1A69A] focus:border-[#6C7E32] focus:ring-2 focus:ring-[#6C7E32]/10"
                />
              </div>
            </div>

            {/* ==================================================
                TRUST MESSAGE
            ================================================== */}

            <div className="rounded-2xl border border-[#E4E2D5] bg-[#F5F8EA] p-5">
              <div className="flex items-start gap-3">
                <FiShield
                  size={19}
                  className="mt-0.5 shrink-0 text-[#6C7E32]"
                />

                <div>
                  <p className="text-sm font-semibold text-[#294536]">
                    Secure & transparent payment
                  </p>

                  <p className="mt-1 text-xs leading-5 text-[#737A70]">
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
            <div className="rounded-2xl border border-[#E4E2D5] bg-white p-6 shadow-sm md:p-7">

              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#294536]">
                    Order Summary
                  </h2>

                  <p className="mt-1 text-sm text-[#858B7E]">
                    {cart.length}{" "}
                    {cart.length === 1
                      ? "item"
                      : "items"}
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F8EA]">
                  <FiShoppingBag
                    size={18}
                    className="text-[#6C7E32]"
                  />
                </div>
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
                        className="flex gap-3 border-b border-[#E8E7DC] pb-4"
                      >
                        {/* Image */}

                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#E4E2D5] bg-[#F5F6ED]">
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
                          <h4 className="truncate text-sm font-semibold text-[#294536]">
                            {item.product.name}
                          </h4>

                          <p className="mt-1 text-xs text-[#858B7E]">
                            Qty: {item.quantity}
                          </p>

                          {isDigital && (
                            <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#FBF6DF] px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#927A20]">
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
                          <p className="text-sm font-semibold text-[#294536]">
                            {formatCurrency(
                              item.subtotal
                            )}
                          </p>

                          <p className="mt-1 text-[10px] text-[#858B7E]">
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
                <div className="flex items-center justify-between text-[#737A70]">
                  <span>Subtotal</span>

                  <span className="font-medium text-[#294536]">
                    {formatCurrency(subtotal)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[#737A70]">
                  <div className="flex items-center gap-2">
                    <FiTruck size={15} />

                    <span>Shipping</span>
                  </div>

                  <span className="font-medium text-[#294536]">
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
                  <div className="mt-5 rounded-xl bg-[#F5F8EA] px-4 py-3">
                    <p className="text-xs leading-5 text-[#5D694E]">
                      Add{" "}
                      <span className="font-semibold text-[#294536]">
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
                  <div className="mt-5 flex items-center gap-2 rounded-xl bg-[#F5F8EA] px-4 py-3">
                    <FiCheckCircle
                      size={15}
                      className="text-[#6C7E32]"
                    />

                    <p className="text-xs font-medium text-[#5D694E]">
                      Free shipping applied to
                      your order.
                    </p>
                  </div>
                )}

              {isDigitalOnly && (
                <div className="mt-5 flex items-center gap-2 rounded-xl bg-[#FBF6DF] px-4 py-3">
                  <FiDownload
                    size={15}
                    className="text-[#C6A548]"
                  />

                  <p className="text-xs font-medium text-[#6E602B]">
                    Digital delivery — no shipping
                    charges.
                  </p>
                </div>
              )}

              {/* Payment split */}

              <div className="mt-6 rounded-xl border border-[#E4E2D5] bg-[#FCFCF7] p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#737A70]">
                  Payment Breakdown
                </p>

                <div className="mt-3 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#737A70]">
                      Pay online
                    </span>

                    <span className="text-sm font-semibold text-[#294536]">
                      {formatCurrency(
                        paymentBreakdown.onlineAmount
                      )}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#737A70]">
                      Pay on delivery
                    </span>

                    <span className="text-sm font-semibold text-[#294536]">
                      {formatCurrency(
                        paymentBreakdown.codAmount
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {/* Total */}

              <div className="mt-6 flex items-center justify-between border-t border-[#E4E2D5] pt-5">
                <div>
                  <p className="text-sm font-semibold text-[#294536]">
                    Grand Total
                  </p>

                  <p className="mt-1 text-xs text-[#858B7E]">
                    Inclusive of applicable charges
                  </p>
                </div>

                <span className="text-2xl font-semibold text-[#294536]">
                  {formatCurrency(total)}
                </span>
              </div>

              {/* Online payment amount */}

              {paymentBreakdown.hasOnlinePayment && (
                <div className="mt-5 rounded-xl bg-[#F5F8EA] px-4 py-3">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#6C7E32]">
                        Due now
                      </p>

                      <p className="mt-0.5 text-xs text-[#737A70]">
                        Online payment
                      </p>
                    </div>

                    <p className="text-lg font-bold text-[#294536]">
                      {formatCurrency(
                        paymentBreakdown.onlineAmount
                      )}
                    </p>
                  </div>

                  {paymentBreakdown.codAmount >
                    0 && (
                    <div className="mt-2 border-t border-[#DDE5C8] pt-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#737A70]">
                          Remaining COD
                        </span>

                        <span className="text-xs font-semibold text-[#294536]">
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
                <div className="mt-5 rounded-xl bg-[#F3F4EE] px-4 py-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#596052]">
                        Pay on delivery
                      </p>

                      <p className="mt-0.5 text-xs text-[#737A70]">
                        No online payment required
                      </p>
                    </div>

                    <p className="text-lg font-bold text-[#294536]">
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
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#294536] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#20392B] disabled:cursor-not-allowed disabled:opacity-50"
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
                    className="mt-0.5 shrink-0 text-[#6C7E32]"
                  />

                  <p className="text-[11px] leading-4 text-[#858B7E]">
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

              <div className="mt-6 border-t border-[#E8E7DC] pt-5">
                <div className="flex items-center justify-center gap-2 text-xs text-[#858B7E]">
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