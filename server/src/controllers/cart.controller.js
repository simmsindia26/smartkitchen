import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";

export const addToCart = async (req, res) => {

  const { productId, quantity = 1 } = req.body;

  const product = await Product.findById(productId);

  if (!product) {
    throw new ApiError(404, "Product not found");
  }

  let cart = await Cart.findOne({
    user: req.user._id,
  });

  if (!cart) {
    cart = await Cart.create({
      user: req.user._id,
      items: [],
    });
  }

  const item = cart.items.find(
    (item) => item.product.toString() === productId
  );

  if (item) {
    item.quantity += quantity;
  } else {
    cart.items.push({
      product: productId,
      quantity,
    });
  }

  await cart.save();

  res.json(
    new ApiResponse(200, "Product added to cart", cart)
  );

};

export const getCart = async (req, res) => {

  const cart = await Cart.findOne({
    user: req.user._id,
  }).populate({
    path: "items.product",
    populate: {
      path: "category",
      select: "name slug",
    },
  });

  res.json(
    new ApiResponse(
      200,
      "Cart fetched successfully",
      cart || { items: [] }
    )
  );

};

export const updateCart = async (req, res) => {

  const { productId, quantity } = req.body;

  const cart = await Cart.findOne({
    user: req.user._id,
  });

  if (!cart) {
    throw new ApiError(404, "Cart not found");
  }

  const item = cart.items.find(
    (i) => i.product.toString() === productId
  );

  if (!item) {
    throw new ApiError(404, "Item not found");
  }

  item.quantity = quantity;

  await cart.save();

  res.json(
    new ApiResponse(
      200,
      "Cart updated successfully",
      cart
    )
  );

};

export const removeFromCart = async (req, res) => {

  const cart = await Cart.findOne({
    user: req.user._id,
  });

  if (!cart) {
    throw new ApiError(404, "Cart not found");
  }

  cart.items = cart.items.filter(
    (item) =>
      item.product.toString() !== req.params.productId
  );

  await cart.save();

  res.json(
    new ApiResponse(
      200,
      "Item removed from cart"
    )
  );

};

export const clearCart = async (req, res) => {

  const cart = await Cart.findOne({
    user: req.user._id,
  });

  if (!cart) {
    throw new ApiError(404, "Cart not found");
  }

  cart.items = [];

  await cart.save();

  res.json(
    new ApiResponse(
      200,
      "Cart cleared successfully"
    )
  );

};

