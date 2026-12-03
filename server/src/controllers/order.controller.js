import axios from "axios";
import crypto from "crypto";

import Cart from "../models/Cart.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import Coupon from "../models/Coupon.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import Address from "../models/Address.js";
import generateInvoice from "../services/invoice.service.js";

/* -------------------------------------------------------------------------- */
/* PAYMENT HELPERS                                                            */
/* -------------------------------------------------------------------------- */

const PAYMENT_OPTIONS = [
  "PREPAID",
  "COD",
  "ADVANCE_25_COD",
];

const normalizePaymentOption = (value) => {
  const option = String(value || "PREPAID")
    .trim()
    .toUpperCase();

  if (!PAYMENT_OPTIONS.includes(option)) {
    throw new ApiError(
      400,
      "Invalid product payment option"
    );
  }

  return option;
};

const generatePaymentCode = () => {
  const randomPart = crypto
    .randomBytes(5)
    .toString("hex")
    .toUpperCase();

  return `BW-${randomPart}`;
};

const generateUniquePaymentCode = async () => {
  for (let attempt = 0; attempt < 5; attempt++) {
    const candidate =
      generatePaymentCode();

    const exists =
      await Order.exists({
        "payment.paymentCode":
          candidate,
      });

    if (!exists) {
      return candidate;
    }
  }

  throw new ApiError(
    500,
    "Unable to generate payment reference"
  );
};

/* -------------------------------------------------------------------------- */
/* CALCULATE PAYMENT BREAKDOWN                                                */
/* -------------------------------------------------------------------------- */

const calculatePaymentBreakdown = (items, shippingCharge) => {
  let onlineAmount = 0;

  for (const item of items) {
    const option = normalizePaymentOption(item.paymentOption);
    const itemSubtotal = Math.max(
      0,
      Number(item.subtotal || 0) - Number(item.discountAmount || 0)
    );

    if (option === "PREPAID") onlineAmount += itemSubtotal;
    if (option === "ADVANCE_25_COD") onlineAmount += itemSubtotal * 0.25;
  }

  const allItemsPrepaid = items.length > 0 && items.every(
    (item) => item.paymentOption === "PREPAID"
  );
  if (allItemsPrepaid) onlineAmount += Number(shippingCharge) || 0;

  const subtotal = items.reduce((sum, item) => sum + (Number(item.subtotal) || 0), 0);
  const discountAmount = items.reduce((sum, item) => sum + (Number(item.discountAmount) || 0), 0);
  const total = Math.max(0, subtotal + (Number(shippingCharge) || 0) - discountAmount);
  onlineAmount = Number(Math.min(total, onlineAmount).toFixed(2));
  const dueAmount = Number(Math.max(0, total - onlineAmount).toFixed(2));

  return {
    totalAmount: Number(total.toFixed(2)),
    advanceRequired: onlineAmount,
    paidAmount: 0,
    dueAmount,
    amount: onlineAmount,
  };
};

const normalizeCouponCode = (value) => String(value || "").trim().toUpperCase();

const calculateCouponDiscount = ({ coupon, items, subtotal, userId }) => {
  const now = new Date();
  if (!coupon || !coupon.isActive) throw new ApiError(400, "This coupon is not active.");
  if (coupon.startDate && now < new Date(coupon.startDate)) throw new ApiError(400, "This coupon is not active yet.");
  if (coupon.endDate && now > new Date(coupon.endDate)) throw new ApiError(400, "This coupon has expired.");
  if (subtotal < Number(coupon.minOrderAmount || 0)) {
    throw new ApiError(400, `Minimum order value for this coupon is ₹${Number(coupon.minOrderAmount || 0).toFixed(2)}.`);
  }
  if (coupon.usageLimit > 0 && coupon.usageCount >= coupon.usageLimit) {
    throw new ApiError(400, "This coupon has reached its usage limit.");
  }

  const eligibleItems = items.filter((item) => {
    if (coupon.appliesTo !== "SELECTED_PRODUCTS") return true;
    return (coupon.applicableProducts || []).some((id) => String(id) === String(item.product));
  });
  const eligibleSubtotal = eligibleItems.reduce((sum, item) => sum + Number(item.subtotal || 0), 0);
  if (!eligibleItems.length || eligibleSubtotal <= 0) {
    throw new ApiError(400, "This coupon is not applicable to the products in your cart.");
  }
  if (coupon.discountType === "PERCENTAGE" && Number(coupon.value) > 100) {
    throw new ApiError(400, "Invalid coupon configuration.");
  }

  let discount = coupon.discountType === "PERCENTAGE"
    ? eligibleSubtotal * Number(coupon.value) / 100
    : Number(coupon.value);
  if (coupon.discountType === "PERCENTAGE" && Number(coupon.maxDiscount || 0) > 0) {
    discount = Math.min(discount, Number(coupon.maxDiscount));
  }
  discount = Number(Math.min(eligibleSubtotal, Math.max(0, discount)).toFixed(2));

  return { discountAmount: discount, eligibleSubtotal, eligibleItems };
};

/* -------------------------------------------------------------------------- */
/* CREATE ORDER                                                               */
/* -------------------------------------------------------------------------- */

export const createOrder = async (
  req,
  res
) => {
  const {
    addressId,
    paymentMethod,
    note,
    couponCode,
  } = req.body;

  /* ------------------------------------------------------------------------ */
  /* PAYMENT METHOD                                                           */
  /* ------------------------------------------------------------------------ */

  const allowedPaymentMethods = [
    "COD",
    "MANUAL",
    "WHATSAPP",
    "UPI",
  ];

  const selectedPaymentMethod =
    paymentMethod || "UPI";

  if (
    !allowedPaymentMethods.includes(
      selectedPaymentMethod
    )
  ) {
    throw new ApiError(
      400,
      "Invalid payment method"
    );
  }

  /* ------------------------------------------------------------------------ */
  /* CART                                                                     */
  /* ------------------------------------------------------------------------ */

  const cart =
    await Cart.findOne({
      user: req.user._id,
    }).populate(
      "items.product"
    );

  if (
    !cart ||
    cart.items.length === 0
  ) {
    throw new ApiError(
      400,
      "Cart is empty"
    );
  }

  /* ------------------------------------------------------------------------ */
  /* PRODUCT TYPES                                                            */
  /* ------------------------------------------------------------------------ */

  const hasPhysicalProduct =
    cart.items.some(
      (item) =>
        item.product &&
        item.product.productType !==
          "DIGITAL"
    );

  const hasDigitalProduct =
    cart.items.some(
      (item) =>
        item.product &&
        item.product.productType ===
          "DIGITAL"
    );

  const isDigitalOnly =
    hasDigitalProduct &&
    !hasPhysicalProduct;

  /* ------------------------------------------------------------------------ */
  /* ADDRESS                                                                  */
  /* ------------------------------------------------------------------------ */

  let address = null;
  let shippingAddress = null;

  if (hasPhysicalProduct) {
    if (!addressId) {
      throw new ApiError(
        400,
        "Delivery address is required for physical products"
      );
    }

    address =
      await Address.findOne({
        _id: addressId,
        user: req.user._id,
      });

    if (!address) {
      throw new ApiError(
        404,
        "Delivery address not found"
      );
    }

    shippingAddress = {
      name:
        address.fullName,

      phone:
        address.phone,

      email:
        address.email,

      address:
        `${address.addressLine1 || ""} ${
          address.addressLine2 || ""
        }`.trim(),

      landmark:
        address.landmark || "",

      city:
        address.city,

      state:
        address.state,

      pincode:
        address.pincode,
    };
  }

  /* ------------------------------------------------------------------------ */
  /* BUILD ORDER ITEMS                                                        */
  /* ------------------------------------------------------------------------ */

  let subtotal = 0;

  const items = [];

  for (const cartItem of cart.items) {
    const product =
      cartItem.product;

    if (!product) {
      throw new ApiError(
        400,
        "One or more products in your cart are no longer available"
      );
    }

    const quantity =
      Number(cartItem.quantity);

    if (
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      throw new ApiError(
        400,
        `Invalid quantity for ${product.name}`
      );
    }

    /* ---------------------------------------------------------------------- */
    /* STATUS                                                                 */
    /* ---------------------------------------------------------------------- */

    if (
      product.status &&
      product.status !== "ACTIVE"
    ) {
      throw new ApiError(
        400,
        `${product.name} is currently unavailable`
      );
    }

    /* ---------------------------------------------------------------------- */
    /* STOCK                                                                  */
    /* ---------------------------------------------------------------------- */

    if (
      product.productType !==
        "DIGITAL" &&
      product.stock < quantity
    ) {
      throw new ApiError(
        400,
        `${product.name} is out of stock`
      );
    }

    /* ---------------------------------------------------------------------- */
    /* PRICE                                                                  */
    /* ---------------------------------------------------------------------- */

    const price =
      product.discountPrice &&
      Number(product.discountPrice) > 0
        ? Number(
            product.discountPrice
          )
        : Number(product.price);

    if (
      !Number.isFinite(price) ||
      price < 0
    ) {
      throw new ApiError(
        400,
        `Invalid price for ${product.name}`
      );
    }

    /* ---------------------------------------------------------------------- */
    /* PRODUCT PAYMENT OPTION                                                 */
    /* ---------------------------------------------------------------------- */

    const paymentOption =
      normalizePaymentOption(
        product.paymentOption
      );

    /*
     * Digital products must always
     * be fully prepaid.
     */
    if (
      product.productType ===
        "DIGITAL" &&
      paymentOption !== "PREPAID"
    ) {
      throw new ApiError(
        400,
        `${product.name} is a digital product and must use PREPAID payment.`
      );
    }

    const itemSubtotal =
      Number(
        (
          price * quantity
        ).toFixed(2)
      );

    subtotal +=
      itemSubtotal;

    items.push({
      product:
        product._id,

      name:
        product.name,

      image:
        product.images?.[0]?.url ||
        "",

      price,

      quantity,

      subtotal:
        itemSubtotal,

      /*
       * Store the payment option
       * on the order item.
       */
      paymentOption,
    });
  }

  subtotal = Number(
    subtotal.toFixed(2)
  );

  /* ------------------------------------------------------------------------ */
  /* SHIPPING                                                                 */
  /* ------------------------------------------------------------------------ */

  let shippingCharge = 0;

  if (hasPhysicalProduct) {
    shippingCharge =
      subtotal >= 999
        ? 0
        : 99;
  }

  /* ------------------------------------------------------------------------ */
  /* COUPON VALIDATION + DISCOUNT ALLOCATION                                  */
  /* ------------------------------------------------------------------------ */

  let appliedCoupon = null;
  let discountAmount = 0;
  const normalizedCode = normalizeCouponCode(couponCode);

  if (normalizedCode) {
    const coupon = await Coupon.findOne({ code: normalizedCode });
    if (coupon && Number(coupon.perUserLimit || 0) > 0) {
      const priorUses = await Order.countDocuments({
        user: req.user._id,
        "coupon.code": normalizedCode,
        status: { $ne: "CANCELLED" },
      });
      if (priorUses >= Number(coupon.perUserLimit)) {
        throw new ApiError(400, "You have already used this coupon the maximum number of times.");
      }
    }
    const result = calculateCouponDiscount({
      coupon,
      items,
      subtotal,
      userId: req.user._id,
    });
    discountAmount = result.discountAmount;

    // Spread the discount across eligible items proportionally so that
    // the online advance and COD balance are based on discounted item values.
    let remainingDiscount = discountAmount;
    for (let index = 0; index < result.eligibleItems.length; index++) {
      const eligible = result.eligibleItems[index];
      const isLast = index === result.eligibleItems.length - 1;
      const share = isLast
        ? remainingDiscount
        : Number((discountAmount * Number(eligible.subtotal) / result.eligibleSubtotal).toFixed(2));
      eligible.discountAmount = Number(Math.min(Number(eligible.subtotal), Math.max(0, share)).toFixed(2));
      remainingDiscount = Number((remainingDiscount - eligible.discountAmount).toFixed(2));
    }

    appliedCoupon = {
      coupon: coupon._id,
      code: coupon.code,
      title: coupon.title || coupon.code,
      category: coupon.category,
      discountType: coupon.discountType,
      value: coupon.value,
      discountAmount,
    };
  }

  /* ------------------------------------------------------------------------ */
  /* PAYMENT BREAKDOWN                                                        */
  /* ------------------------------------------------------------------------ */

  const paymentBreakdown = calculatePaymentBreakdown(items, shippingCharge);

  const {
    totalAmount,
    advanceRequired,
    paidAmount,
    dueAmount,
    amount,
  } = paymentBreakdown;

  const onlinePaymentRequired =
    advanceRequired > 0;

  const allItemsCod =
    items.every(
      (item) =>
        item.paymentOption ===
        "COD"
    );

  /* ------------------------------------------------------------------------ */
  /* VALIDATE SELECTED PAYMENT METHOD                                        */
  /* ------------------------------------------------------------------------ */

  /*
   * COD-only cart must use COD.
   */
  if (
    allItemsCod &&
    selectedPaymentMethod !==
      "COD"
  ) {
    throw new ApiError(
      400,
      "This cart contains COD products only. Please select Cash on Delivery."
    );
  }

  /*
   * If anything requires online payment,
   * COD cannot be selected as the primary
   * payment method.
   */
  if (
    onlinePaymentRequired &&
    (
      selectedPaymentMethod ===
        "COD" ||
      selectedPaymentMethod ===
        "WHATSAPP"
    )
  ) {
    throw new ApiError(
      400,
      "Online payment is required for one or more products in your cart."
    );
  }

  /*
   * WhatsApp/manual flow cannot replace
   * an online payment requirement.
   */
  if (
    onlinePaymentRequired &&
    selectedPaymentMethod ===
      "MANUAL"
  ) {
    /*
     * MANUAL can be used for submitting
     * payment information if your frontend
     * handles that flow.
     */
  }

  /* ------------------------------------------------------------------------ */
  /* PAYMENT CODE                                                             */
  /* ------------------------------------------------------------------------ */

  const paymentCode =
    await generateUniquePaymentCode();

  /* ------------------------------------------------------------------------ */
  /* PAYMENT DATA                                                             */
  /* ------------------------------------------------------------------------ */

  const payment = {
    status:
      advanceRequired > 0
        ? "PENDING"
        : "PENDING",

    /*
     * Complete order amount.
     */
    totalAmount,

    /*
     * Amount required online.
     */
    advanceRequired,

    /*
     * Amount already paid.
     */
    paidAmount,

    /*
     * Amount remaining.
     */
    dueAmount,

    /*
     * Compatibility with existing
     * payment/Razorpay/UPI code.
     *
     * This is the amount to collect
     * online.
     */
    amount,

    paymentCode,

    utr: "",

    submittedAt:
      null,

    paidAt:
      null,

    verifiedBy:
      null,

    verifiedAt:
      null,

    note: "",
  };

  /* ------------------------------------------------------------------------ */
  /* CREATE ORDER                                                             */
  /* ------------------------------------------------------------------------ */

  const order =
    await Order.create({
      user:
        req.user._id,

      items,

      shippingAddress,

      paymentMethod:
        selectedPaymentMethod,

      payment,

      subtotal,
      discountAmount,
      coupon: appliedCoupon,
      shippingCharge,
      total: totalAmount,
      note,
    });

  if (appliedCoupon) {
    await Coupon.updateOne(
      { _id: appliedCoupon.coupon },
      { $inc: { usageCount: 1 } }
    );
  }

  /* ------------------------------------------------------------------------ */
  /* REDUCE PHYSICAL STOCK                                                   */
  /* ------------------------------------------------------------------------ */

  /*
   * Stock is reduced when the order is created,
   * exactly as in your existing implementation.
   */
  for (const cartItem of cart.items) {
    const product =
      cartItem.product;

    if (
      product &&
      product.productType !==
        "DIGITAL"
    ) {
      product.stock -= Number(
        cartItem.quantity
      );

      if (product.stock < 0) {
        product.stock = 0;
      }

      await product.save();
    }
  }

  /* ------------------------------------------------------------------------ */
  /* CLEAR CART                                                               */
  /* ------------------------------------------------------------------------ */

  cart.items = [];

  await cart.save();

  /* ------------------------------------------------------------------------ */
  /* WHATSAPP                                                                 */
  /* ------------------------------------------------------------------------ */

  let whatsappUrl = null;

  if (
    selectedPaymentMethod ===
    "WHATSAPP"
  ) {
    let message =
      `🍳 *Smart Kitchen Order*\n\n` +
      `🆔 Order ID: ${order._id}\n` +
      `💳 Payment Code: ${paymentCode}\n\n`;

    /* ---------------------------------------------------------------------- */
    /* PHYSICAL / MIXED ORDER                                                 */
    /* ---------------------------------------------------------------------- */

    if (address) {
      message +=
        `👤 Name: ${address.fullName}\n` +
        `📞 Phone: ${address.phone}\n` +
        `📧 Email: ${address.email}\n\n` +
        `📍 Address:\n` +
        `${address.addressLine1 || ""}\n` +
        `${address.addressLine2 || ""}\n` +
        `${address.landmark || ""}\n` +
        `${address.city}, ${address.state} - ${address.pincode}\n\n`;
    }

    /* ---------------------------------------------------------------------- */
    /* DIGITAL ONLY                                                           */
    /* ---------------------------------------------------------------------- */

    if (isDigitalOnly) {
      message +=
        `📦 *Digital Order*\n\n` +
        `No delivery address required.\n\n`;
    }

    /* ---------------------------------------------------------------------- */
    /* ITEMS                                                                  */
    /* ---------------------------------------------------------------------- */

    message +=
      `🛒 Items:\n`;

    for (const item of items) {
      message +=
        `• ${item.name} × ${item.quantity} — ₹${item.subtotal}\n` +
        `  Payment: ${item.paymentOption}\n`;
    }

    /* ---------------------------------------------------------------------- */
    /* PAYMENT                                                                */
    /* ---------------------------------------------------------------------- */

    message +=
      `\n💰 Subtotal: ₹${subtotal}\n` +
      `🚚 Shipping: ₹${shippingCharge}\n` +
      `💵 Total: ₹${totalAmount}\n` +
      `💳 Online Payment: ₹${advanceRequired}\n` +
      `📦 COD Due: ₹${dueAmount}\n\n` +
      `Please confirm my order.`;

    whatsappUrl =
      `https://wa.me/916370959032?text=` +
      encodeURIComponent(message);
  }

  /* ------------------------------------------------------------------------ */
  /* RESPONSE                                                                 */
  /* ------------------------------------------------------------------------ */

  return res.status(201).json(
    new ApiResponse(
      201,
      "Order placed successfully",
      {
        order,

        orderId:
          order._id,

        paymentCode,

        /*
         * Amount frontend should
         * collect online.
         */
        paymentAmount:
          advanceRequired,

        /*
         * Full order amount.
         */
        totalAmount,
        subtotal,
        discountAmount,
        coupon: appliedCoupon,

        /*
         * Online amount.
         */
        advanceRequired,

        /*
         * Amount payable at delivery.
         */
        dueAmount,

        whatsappUrl,

        isDigitalOnly,

        paymentRequired:
          onlinePaymentRequired,
      }
    )
  );
};

/* -------------------------------------------------------------------------- */
/* SUBMIT UPI / ONLINE PAYMENT                                                */
/* -------------------------------------------------------------------------- */

export const submitUpiPayment = async (
  req,
  res
) => {
  const { utr } =
    req.body;

  if (!utr) {
    throw new ApiError(
      400,
      "UTR / transaction ID is required"
    );
  }

  const cleanUtr =
    String(utr).trim();

  if (cleanUtr.length < 6) {
    throw new ApiError(
      400,
      "Please enter a valid UTR / transaction ID"
    );
  }

  const order =
    await Order.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

  if (!order) {
    throw new ApiError(
      404,
      "Order not found"
    );
  }

  if (
    order.paymentMethod !==
      "UPI" &&
    order.paymentMethod !==
      "MANUAL"
  ) {
    throw new ApiError(
      400,
      "This order does not use online payment"
    );
  }

  if (
    order.status ===
    "CANCELLED"
  ) {
    throw new ApiError(
      400,
      "Cancelled orders cannot receive payment"
    );
  }

  if (
    order.payment?.status ===
    "PAID"
  ) {
    throw new ApiError(
      400,
      "This order has already been paid"
    );
  }

  if (
    Number(
      order.payment?.advanceRequired
    ) <= 0
  ) {
    throw new ApiError(
      400,
      "This order does not require an online payment"
    );
  }

  /* ------------------------------------------------------------------------ */
  /* DUPLICATE UTR                                                            */
  /* ------------------------------------------------------------------------ */

  const duplicateUtr =
    await Order.findOne({
      "payment.utr":
        cleanUtr,

      _id: {
        $ne:
          order._id,
      },
    });

  if (duplicateUtr) {
    throw new ApiError(
      400,
      "This UTR has already been submitted"
    );
  }

  /* ------------------------------------------------------------------------ */
  /* SAVE PAYMENT                                                             */
  /* ------------------------------------------------------------------------ */

  order.payment.utr =
    cleanUtr;

  order.payment.status =
    "PAYMENT_SUBMITTED";

  order.payment.submittedAt =
    new Date();

  await order.save();

  return res.status(200).json(
    new ApiResponse(
      200,
      "Payment details submitted successfully. Payment is pending verification.",
      {
        orderId:
          order._id,

        paymentCode:
          order.payment
            .paymentCode,

        utr:
          order.payment.utr,

        paymentAmount:
          order.payment
            .advanceRequired,

        dueAmount:
          order.payment
            .dueAmount,

        paymentStatus:
          order.payment.status,
      }
    )
  );
};

/* -------------------------------------------------------------------------- */
/* VERIFY ONLINE PAYMENT — ADMIN                                             */
/* -------------------------------------------------------------------------- */

export const verifyUpiPayment =
  async (req, res) => {
    const order =
      await Order.findById(
        req.params.id
      );

    if (!order) {
      throw new ApiError(
        404,
        "Order not found"
      );
    }

    if (
      order.paymentMethod !==
        "UPI" &&
      order.paymentMethod !==
        "MANUAL"
    ) {
      throw new ApiError(
        400,
        "This order does not use online payment"
      );
    }

    if (
      order.payment?.status !==
      "PAYMENT_SUBMITTED"
    ) {
      throw new ApiError(
        400,
        "Payment has not been submitted for verification"
      );
    }

    if (
      !order.payment?.utr
    ) {
      throw new ApiError(
        400,
        "UTR is missing"
      );
    }

    /* ---------------------------------------------------------------------- */
    /* VERIFY ONLINE PAYMENT                                                  */
    /* ---------------------------------------------------------------------- */

    const onlineAmount =
      Number(
        order.payment
          .advanceRequired
      ) || 0;

    const totalAmount =
      Number(
        order.payment
          .totalAmount
      ) ||
      Number(order.total) ||
      0;

    order.payment.paidAmount =
      onlineAmount;

    order.payment.dueAmount =
      Number(
        (
          totalAmount -
          onlineAmount
        ).toFixed(2)
      );

    order.payment.status =
      onlineAmount >=
      totalAmount
        ? "PAID"
        : "PARTIALLY_PAID";

    order.payment.paidAt =
      new Date();

    order.payment.verifiedAt =
      new Date();

    order.payment.verifiedBy =
      req.user._id;

    /*
     * If there is no COD balance,
     * the order is fully paid.
     *
     * Otherwise it is partially paid
     * and the remaining amount is COD.
     */
    if (
      order.payment.dueAmount <=
      0
    ) {
      order.payment.dueAmount =
        0;

      order.payment.status =
        "PAID";

      if (
        order.status ===
        "PENDING"
      ) {
        order.status =
          "CONFIRMED";
      }
    } else {
      order.payment.status =
        "PARTIALLY_PAID";

      if (
        order.status ===
        "PENDING"
      ) {
        order.status =
          "CONFIRMED";
      }
    }

    await order.save();

    return res.status(200).json(
      new ApiResponse(
        200,
        "Online payment verified successfully",
        {
          order,

          paymentStatus:
            order.payment.status,

          paidAmount:
            order.payment
              .paidAmount,

          dueAmount:
            order.payment
              .dueAmount,
        }
      )
    );
  };

/* -------------------------------------------------------------------------- */
/* REJECT ONLINE PAYMENT — ADMIN                                             */
/* -------------------------------------------------------------------------- */

export const rejectUpiPayment =
  async (req, res) => {
    const order =
      await Order.findById(
        req.params.id
      );

    if (!order) {
      throw new ApiError(
        404,
        "Order not found"
      );
    }

    if (
      order.paymentMethod !==
        "UPI" &&
      order.paymentMethod !==
        "MANUAL"
    ) {
      throw new ApiError(
        400,
        "This order does not use online payment"
      );
    }

    if (
      order.payment?.status !==
      "PAYMENT_SUBMITTED"
    ) {
      throw new ApiError(
        400,
        "There is no submitted payment to reject"
      );
    }

    order.payment.status =
      "FAILED";

    order.payment.note =
      req.body.note ||
      "Online payment could not be verified.";

    await order.save();

    return res.status(200).json(
      new ApiResponse(
        200,
        "Online payment rejected",
        {
          order,

          paymentStatus:
            order.payment.status,
        }
      )
    );
  };

/* -------------------------------------------------------------------------- */
/* GET MY ORDERS                                                              */
/* -------------------------------------------------------------------------- */

export const getMyOrders =
  async (req, res) => {
    const orders =
      await Order.find({
        user: req.user._id,
      })
        .populate({
          path:
            "items.product",

          select:
            "name slug images price discountPrice productType paymentOption digitalProduct",
        })
        .sort({
          createdAt: -1,
        });

    return res.json(
      new ApiResponse(
        200,
        "Orders fetched successfully",
        orders
      )
    );
  };

/* -------------------------------------------------------------------------- */
/* GET SINGLE ORDER                                                           */
/* -------------------------------------------------------------------------- */

export const getOrder =
  async (req, res) => {
    let query = {
      _id:
        req.params.id,
    };

    if (
      req.user.role !==
      "ADMIN"
    ) {
      query.user =
        req.user._id;
    }

    const order =
      await Order.findOne(
        query
      )
        .populate(
          "user",
          "firstName lastName email phone"
        )
       .populate({
  path: "items.product",
  select:
    "name slug images price discountPrice productType paymentOption digitalProduct weight length breadth height",
});

    if (!order) {
      throw new ApiError(
        404,
        "Order not found"
      );
    }

    return res.json(
      new ApiResponse(
        200,
        "Order fetched successfully",
        order
      )
    );
  };

/* -------------------------------------------------------------------------- */
/* GET ALL ORDERS                                                             */
/* -------------------------------------------------------------------------- */

export const getOrders =
  async (req, res) => {
    const orders =
      await Order.find()
        .populate(
          "user",
          "firstName lastName email phone"
        )
        .populate({
          path:
            "items.product",

          select:
            "name slug images price discountPrice productType paymentOption digitalProduct",
        })
        .sort({
          createdAt: -1,
        });

    return res.json(
      new ApiResponse(
        200,
        "Orders fetched successfully",
        orders
      )
    );
  };

/* -------------------------------------------------------------------------- */
/* UPDATE ORDER STATUS                                                        */
/* -------------------------------------------------------------------------- */

export const updateOrderStatus =
  async (req, res) => {
    const order =
      await Order.findById(
        req.params.id
      );

    if (!order) {
      throw new ApiError(
        404,
        "Order not found"
      );
    }

    order.status =
      req.body.status;

    await order.save();

    return res.json(
      new ApiResponse(
        200,
        "Order updated successfully",
        order
      )
    );
  };

/* -------------------------------------------------------------------------- */
/* GET INVOICE                                                                */
/* -------------------------------------------------------------------------- */

export const getInvoice =
  async (req, res) => {
    const order =
      await Order.findById(
        req.params.id
      )
        .populate("user")
        .populate({
          path:
            "items.product",

          select:
            "name slug images price discountPrice productType paymentOption digitalProduct",
        });

    if (!order) {
      throw new ApiError(
        404,
        "Order not found"
      );
    }

    return res.json(
      new ApiResponse(
        200,
        "Invoice fetched successfully",
        order
      )
    );
  };

/* -------------------------------------------------------------------------- */
/* DOWNLOAD INVOICE                                                           */
/* -------------------------------------------------------------------------- */

export const downloadInvoice =
  async (req, res) => {
    const order =
      await Order.findById(
        req.params.id
      )
        .populate({
          path:
            "items.product",

          select:
            "name slug images price discountPrice productType paymentOption digitalProduct",
        })
        .populate(
          "user",
          "firstName lastName email phone"
        );

    if (!order) {
      throw new ApiError(
        404,
        "Order not found"
      );
    }

    generateInvoice(
      order,
      res
    );
  };

/* -------------------------------------------------------------------------- */
/* GET MY DIGITAL PRODUCTS                                                    */
/* -------------------------------------------------------------------------- */

export const getMyDigitalProducts =
  async (req, res) => {
    try {
      const orders =
        await Order.find({
          user:
            req.user._id,

          status: {
            $ne:
              "CANCELLED",
          },
        })
          .populate({
            path:
              "items.product",

            select:
              "name slug images price discountPrice productType paymentOption digitalProduct",
          })
          .sort({
            createdAt: -1,
          });

      const digitalProducts =
        [];

      for (
        const order of orders
      ) {
        if (
          !order.items ||
          order.items.length === 0
        ) {
          continue;
        }

        for (
          const item of order.items
        ) {
          if (!item.product) {
            continue;
          }

          const product =
            item.product;

          if (
            product.productType !==
            "DIGITAL"
          ) {
            continue;
          }

          const digitalProduct =
            product.digitalProduct ||
            {};

          const image =
            product.images &&
            product.images.length > 0
              ? product.images[0]
                  ?.url || ""
              : item.image || "";

          digitalProducts.push({
            _id:
              product._id.toString(),

            name:
              item.name ||
              product.name ||
              "Digital Product",

            slug:
              product.slug || "",

            image,

            digitalProduct: {
              fileType:
                digitalProduct.fileType ||
                "OTHER",

              fileName:
                digitalProduct.fileName ||
                "",

              fileSize:
                Number(
                  digitalProduct.fileSize
                ) || 0,

              duration:
                Number(
                  digitalProduct.duration
                ) || 0,
            },

            price:
              Number(
                item.price
              ) || 0,

            quantity:
              Number(
                item.quantity
              ) || 1,

            orderId:
              order._id.toString(),

            purchasedAt:
              order.createdAt,

            orderStatus:
              order.status,

            paymentStatus:
              order.payment
                ?.status ||
              "PENDING",

            paymentCode:
              order.payment
                ?.paymentCode ||
              "",

            canDownload:
              order.payment
                ?.status ===
                "PAID" &&
              order.status !==
                "CANCELLED",
          });
        }
      }

      return res.status(200).json(
        new ApiResponse(
          200,
          "Digital products fetched successfully",
          digitalProducts
        )
      );
    } catch (error) {
      console.error(
        "GET MY DIGITAL PRODUCTS ERROR:",
        error
      );

      return res.status(500).json(
        new ApiResponse(
          500,
          error?.message ||
            "Failed to fetch digital products.",
          null
        )
      );
    }
  };

/* -------------------------------------------------------------------------- */
/* DOWNLOAD DIGITAL PRODUCT                                                  */
/* -------------------------------------------------------------------------- */

export const downloadDigitalProduct =
  async (req, res) => {
    try {
      const {
        productId,
      } = req.params;

      if (!productId) {
        return res.status(400).json({
          success: false,
          message:
            "Product ID is required.",
        });
      }

      const order =
        await Order.findOne({
          user:
            req.user._id,

          status: {
            $ne:
              "CANCELLED",
          },

          "items.product":
            productId,

          "payment.status":
            "PAID",
        }).populate({
          path:
            "items.product",

          select:
            "name productType digitalProduct",
        });

      if (!order) {
        return res.status(403).json({
          success: false,
          message:
            "Payment has not been verified for this digital product.",
        });
      }

      const orderItem =
        order.items.find(
          (item) =>
            item.product &&
            item.product._id &&
            item.product._id
              .toString() ===
              productId.toString()
        );

      if (
        !orderItem ||
        !orderItem.product
      ) {
        return res.status(404).json({
          success: false,
          message:
            "Digital product not found in this order.",
        });
      }

      const product =
        orderItem.product;

      if (
        product.productType !==
        "DIGITAL"
      ) {
        return res.status(400).json({
          success: false,
          message:
            "This product is not a digital product.",
        });
      }

      const fileUrl =
        product.digitalProduct
          ?.fileUrl;

      if (!fileUrl) {
        return res.status(404).json({
          success: false,
          message:
            "Digital file is currently unavailable.",
        });
      }

      const response =
        await axios.get(
          fileUrl,
          {
            responseType:
              "stream",
          }
        );

      const originalFileName =
        product.digitalProduct
          ?.fileName ||
        product.name?.replace(
          /[^a-z0-9]/gi,
          "-"
        ) ||
        "digital-product";

      const fileType =
        product.digitalProduct
          ?.fileType;

      let extension = "";

      switch (fileType) {
        case "PDF":
          extension = ".pdf";
          break;

        case "VIDEO":
          extension = ".mp4";
          break;

        case "AUDIO":
          extension = ".mp3";
          break;

        case "EBOOK":
          extension = ".epub";
          break;

        case "ZIP":
          extension = ".zip";
          break;

        case "DOCUMENT":
          extension = ".docx";
          break;

        default:
          extension = "";
      }

      const fileName =
        originalFileName.includes(
          "."
        )
          ? originalFileName
          : `${originalFileName}${extension}`;

      res.setHeader(
        "Content-Disposition",
        `attachment; filename="${fileName}"`
      );

      const contentType =
        typeof response.headers[
          "content-type"
        ] === "string"
          ? response.headers[
              "content-type"
            ]
          : "application/octet-stream";

      res.setHeader(
        "Content-Type",
        contentType
      );

      if (
        response.headers[
          "content-length"
        ]
      ) {
        res.setHeader(
          "Content-Length",
          response.headers[
            "content-length"
          ]
        );
      }

      response.data.pipe(res);
    } catch (error) {
      console.error(
        "DIGITAL PRODUCT DOWNLOAD ERROR:",
        error
      );

      if (!res.headersSent) {
        return res.status(500).json({
          success: false,
          message:
            error?.message ||
            "Unable to download digital product.",
        });
      }
    }
  };
