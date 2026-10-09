import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";

/* -------------------------------------------------------------------------- */
/* ADD TO CART                                                                */
/* -------------------------------------------------------------------------- */

export const addToCart = async (req, res) => {
  console.log("ADD TO CART USER:", req.user);

  if (!req.user) {
    throw new ApiError(
      401,
      "Please login to add items to your cart."
    );
  }

  const {
    productId,
    quantity = 1,
  } = req.body;

  const requestedQuantity =
    Number(quantity);

  /* ------------------------------------------------------------------------ */
  /* VALIDATE QUANTITY                                                        */
  /* ------------------------------------------------------------------------ */

  if (
    !Number.isInteger(requestedQuantity) ||
    requestedQuantity < 1
  ) {
    throw new ApiError(
      400,
      "Quantity must be at least 1"
    );
  }

  /* ------------------------------------------------------------------------ */
  /* FIND PRODUCT                                                             */
  /* ------------------------------------------------------------------------ */

  const product =
    await Product.findById(productId);

  if (!product) {
    throw new ApiError(
      404,
      "Product not found"
    );
  }

  /* ------------------------------------------------------------------------ */
  /* PRODUCT STATUS                                                           */
  /* ------------------------------------------------------------------------ */

  if (product.status !== "ACTIVE") {
    throw new ApiError(
      400,
      "This product is currently unavailable"
    );
  }

  /* ------------------------------------------------------------------------ */
  /* DIGITAL PRODUCT                                                          */
  /* ------------------------------------------------------------------------ */

  if (
    product.productType === "DIGITAL"
  ) {
    // Digital products don't require stock validation.
  }

  /* ------------------------------------------------------------------------ */
  /* PHYSICAL PRODUCT STOCK                                                   */
  /* ------------------------------------------------------------------------ */

  if (
    product.productType === "PHYSICAL" &&
    product.stock < requestedQuantity
  ) {
    throw new ApiError(
      400,
      `Only ${product.stock} item${
        product.stock === 1 ? "" : "s"
      } available`
    );
  }

  /* ------------------------------------------------------------------------ */
  /* FIND / CREATE CART                                                       */
  /* ------------------------------------------------------------------------ */

  let cart =
    await Cart.findOne({
      user: req.user._id,
    });

  if (!cart) {
    cart =
      await Cart.create({
        user: req.user._id,
        items: [],
      });
  }

  /* ------------------------------------------------------------------------ */
  /* FIND EXISTING ITEM                                                       */
  /* ------------------------------------------------------------------------ */

  const item =
    cart.items.find(
      (item) =>
        item.product.toString() ===
        productId
    );

  if (item) {
    const newQuantity =
      item.quantity +
      requestedQuantity;

    /* Check total quantity against stock */
    if (
      product.productType === "PHYSICAL" &&
      product.stock < newQuantity
    ) {
      throw new ApiError(
        400,
        `Only ${product.stock} item${
          product.stock === 1 ? "" : "s"
        } available`
      );
    }

    item.quantity =
      newQuantity;
  } else {
    cart.items.push({
      product: productId,
      quantity:
        requestedQuantity,
    });
  }

  await cart.save();

  /* ------------------------------------------------------------------------ */
  /* RETURN POPULATED CART                                                    */
  /* ------------------------------------------------------------------------ */

  const updatedCart =
    await Cart.findOne({
      user: req.user._id,
    }).populate({
      path: "items.product",
      populate: {
        path: "category",
        select: "name slug",
      },
    });

  return res.json(
    new ApiResponse(
      200,
      "Product added to cart",
      updatedCart
    )
  );
};

/* -------------------------------------------------------------------------- */
/* GET CART                                                                   */
/* -------------------------------------------------------------------------- */

export const getCart = async (
  req,
  res
) => {
  if (!req.user) {
    throw new ApiError(
      401,
      "Please login to view your cart."
    );
  }

  const cart =
    await Cart.findOne({
      user: req.user._id,
    }).populate({
      path: "items.product",
      populate: {
        path: "category",
        select: "name slug",
      },
    });

  return res.json(
    new ApiResponse(
      200,
      "Cart fetched successfully",
      cart || {
        items: [],
      }
    )
  );
};

/* -------------------------------------------------------------------------- */
/* UPDATE CART                                                                */
/* -------------------------------------------------------------------------- */

export const updateCart = async (
  req,
  res
) => {
  if (!req.user) {
    throw new ApiError(
      401,
      "Please login to update your cart."
    );
  }

  const {
    productId,
    quantity,
  } = req.body;

  const requestedQuantity =
    Number(quantity);

  /* ------------------------------------------------------------------------ */
  /* VALIDATE QUANTITY                                                        */
  /* ------------------------------------------------------------------------ */

  if (
    !Number.isInteger(
      requestedQuantity
    ) ||
    requestedQuantity < 1
  ) {
    throw new ApiError(
      400,
      "Quantity must be at least 1"
    );
  }

  /* ------------------------------------------------------------------------ */
  /* FIND CART                                                                */
  /* ------------------------------------------------------------------------ */

  const cart =
    await Cart.findOne({
      user: req.user._id,
    });

  if (!cart) {
    throw new ApiError(
      404,
      "Cart not found"
    );
  }

  /* ------------------------------------------------------------------------ */
  /* FIND ITEM                                                                */
  /* ------------------------------------------------------------------------ */

  const item =
    cart.items.find(
      (i) =>
        i.product.toString() ===
        productId
    );

  if (!item) {
    throw new ApiError(
      404,
      "Item not found"
    );
  }

  /* ------------------------------------------------------------------------ */
  /* FIND PRODUCT                                                             */
  /* ------------------------------------------------------------------------ */

  const product =
    await Product.findById(
      productId
    );

  if (!product) {
    throw new ApiError(
      404,
      "Product not found"
    );
  }

  /* ------------------------------------------------------------------------ */
  /* PRODUCT STATUS                                                           */
  /* ------------------------------------------------------------------------ */

  if (product.status !== "ACTIVE") {
    throw new ApiError(
      400,
      "This product is currently unavailable"
    );
  }

  /* ------------------------------------------------------------------------ */
  /* STOCK VALIDATION                                                         */
  /* ------------------------------------------------------------------------ */

  if (
    product.productType === "PHYSICAL" &&
    product.stock <
      requestedQuantity
  ) {
    throw new ApiError(
      400,
      `Only ${product.stock} item${
        product.stock === 1 ? "" : "s"
      } available`
    );
  }

  /* ------------------------------------------------------------------------ */
  /* UPDATE QUANTITY                                                          */
  /* ------------------------------------------------------------------------ */

  item.quantity =
    requestedQuantity;

  await cart.save();

  /* ------------------------------------------------------------------------ */
  /* RETURN POPULATED CART                                                    */
  /* ------------------------------------------------------------------------ */

  const updatedCart =
    await Cart.findOne({
      user: req.user._id,
    }).populate({
      path: "items.product",
      populate: {
        path: "category",
        select: "name slug",
      },
    });

  return res.json(
    new ApiResponse(
      200,
      "Cart updated successfully",
      updatedCart
    )
  );
};

/* -------------------------------------------------------------------------- */
/* REMOVE FROM CART                                                           */
/* -------------------------------------------------------------------------- */

export const removeFromCart = async (
  req,
  res
) => {
  if (!req.user) {
    throw new ApiError(
      401,
      "Please login to remove items from your cart."
    );
  }

  const cart =
    await Cart.findOne({
      user: req.user._id,
    });

  if (!cart) {
    throw new ApiError(
      404,
      "Cart not found"
    );
  }

  cart.items =
    cart.items.filter(
      (item) =>
        item.product.toString() !==
        req.params.productId
    );

  await cart.save();

  return res.json(
    new ApiResponse(
      200,
      "Item removed from cart"
    )
  );
};

/* -------------------------------------------------------------------------- */
/* CLEAR CART                                                                */
/* -------------------------------------------------------------------------- */

export const clearCart = async (
  req,
  res
) => {
  if (!req.user) {
    throw new ApiError(
      401,
      "Please login to clear your cart."
    );
  }

  const cart =
    await Cart.findOne({
      user: req.user._id,
    });

  if (!cart) {
    throw new ApiError(
      404,
      "Cart not found"
    );
  }

  cart.items = [];

  await cart.save();

  return res.json(
    new ApiResponse(
      200,
      "Cart cleared successfully"
    )
  );
};
