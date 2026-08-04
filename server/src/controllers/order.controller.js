import Cart from "../models/Cart.js";
import Order from "../models/Order.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import Address from "../models/Address.js";
import generateInvoice from "../services/invoice.service.js";

export const createOrder = async (req, res) => {
const {
  addressId,
  paymentMethod,
  note,
} = req.body;

const address =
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

const shippingAddress = {
  name: address.fullName,
  phone: address.phone,
  email: address.email,
  address: `${address.addressLine1} ${address.addressLine2}`,
  landmark: address.landmark,
  city: address.city,
  state: address.state,
  pincode: address.pincode,
};

  const cart = await Cart.findOne({
    user: req.user._id,
  }).populate("items.product");

  if (!cart || cart.items.length === 0) {
    throw new ApiError(400, "Cart is empty");
  }

  let subtotal = 0;

  const items = cart.items.map((item) => {
    const product = item.product;

    const price =
      product.discountPrice &&
      product.discountPrice > 0
        ? product.discountPrice
        : product.price;

    const itemSubtotal =
      Number(price) *
      Number(item.quantity);

    subtotal += itemSubtotal;

    return {
      product: product._id,
      name: product.name,
      image:
        product.images?.[0]?.url || "",
      price: Number(price),
      quantity: Number(item.quantity),
      subtotal: Number(itemSubtotal),
    };
  });

  const shippingCharge =
    subtotal >= 999 ? 0 : 99;

  const total =
    Number(subtotal) +
    Number(shippingCharge);

const order = await Order.create({

  user: req.user._id,

  items,

  shippingAddress: {
    name: address.fullName,
    phone: address.phone,
    email: address.email,
    address: `${address.addressLine1} ${address.addressLine2}`,
    landmark: address.landmark,
    city: address.city,
    state: address.state,
    pincode: address.pincode,
  },

  paymentMethod,

  subtotal,

  shippingCharge,

  total,

  note,

});
  cart.items = [];

  await cart.save();

  let whatsappUrl = null;

  if (paymentMethod === "WHATSAPP") {
const message = `🌿 *Beyond Waste Order*

🆔 Order ID: ${order._id}

👤 Name: ${address.fullName}
📞 Phone: ${address.phone}
📧 Email: ${address.email}

📍 Address:
${address.addressLine1}
${address.addressLine2}
${address.landmark}

${address.city},
${address.state} - ${address.pincode}

💰 Total: ₹${total}

Please confirm my order.`;

whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(
      message
    )}`;
  }

return res.status(201).json(
  new ApiResponse(
    201,
    "Order placed successfully",
    {
      order,
      orderId: order._id,
      whatsappUrl,
    }
  )
);
};

export const getMyOrders = async (req, res) => {

  const orders = await Order.find({
    user: req.user._id,
  })
    .populate({
      path: "items.product",
      select:
        "name slug images price discountPrice",
    })
    .sort({
      createdAt: -1,
    });

  res.json(
    new ApiResponse(
      200,
      "Orders fetched successfully",
      orders
    )
  );

};

export const getOrder = async (req, res) => {

  const order = await Order.findOne({
    _id: req.params.id,
    user: req.user._id,
  })
    .populate({
      path: "items.product",
      select:
        "name slug images price discountPrice",
    });

  if (!order) {
    throw new ApiError(
      404,
      "Order not found"
    );
  }

  res.json(
    new ApiResponse(
      200,
      "Order fetched successfully",
      order
    )
  );

};

export const getOrders = async (req, res) => {

  const orders = await Order.find()
    .populate("user", "name email")
    .sort({
      createdAt: -1,
    });

  res.json(
    new ApiResponse(
      200,
      "Orders fetched successfully",
      orders
    )
  );

};

export const updateOrderStatus = async (req, res) => {

  const order = await Order.findById(req.params.id);

  if (!order) {
    throw new ApiError(404, "Order not found");
  }

  order.status = req.body.status;

  await order.save();

  res.json(
    new ApiResponse(
      200,
      "Order updated successfully",
      order
    )
  );

};

export const getInvoice = async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate("user")
    .populate("items.product");

  if (!order) {
    throw new ApiError(404, "Order not found");
  }

  res.json(
    new ApiResponse(
      200,
      "Invoice fetched successfully",
      order
    )
  );
};

export const downloadInvoice = async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate(
      "items.product",
      "name slug images"
    )
    .populate(
      "user",
      "firstName lastName email phone"
    );

  if (!order) {
    throw new ApiError(404, "Order not found");
  }

  generateInvoice(order, res);
};