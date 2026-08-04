import Wishlist from "../models/Wishlist.js";
import Product from "../models/Product.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";

/* -------------------------------------------------------------------------- */
/*                              ADD TO WISHLIST                               */
/* -------------------------------------------------------------------------- */

export const addToWishlist = async (req, res) => {
  const { productId } = req.body;

  const product = await Product.findById(productId);

  if (!product) {
    throw new ApiError(404, "Product not found");
  }

  let wishlist = await Wishlist.findOne({
    user: req.user._id,
  });

  if (!wishlist) {
    wishlist = await Wishlist.create({
      user: req.user._id,
      products: [],
    });
  }

  const exists = wishlist.products.some(
    (id) => id.toString() === productId
  );

  if (exists) {
    throw new ApiError(
      400,
      "Product already in wishlist"
    );
  }

  wishlist.products.push(productId);

  await wishlist.save();

  res.status(200).json(
    new ApiResponse(
      200,
      "Product added to wishlist",
      wishlist
    )
  );
};

/* -------------------------------------------------------------------------- */
/*                              GET WISHLIST                                  */
/* -------------------------------------------------------------------------- */

export const getWishlist = async (req, res) => {
  const wishlist = await Wishlist.findOne({
    user: req.user._id,
  }).populate({
    path: "products",
    populate: {
      path: "category",
      select: "name slug",
    },
  });

  res.status(200).json(
    new ApiResponse(
      200,
      "Wishlist fetched successfully",
      wishlist || { products: [] }
    )
  );
};

/* -------------------------------------------------------------------------- */
/*                           REMOVE FROM WISHLIST                             */
/* -------------------------------------------------------------------------- */

export const removeFromWishlist = async (
  req,
  res
) => {
  const wishlist = await Wishlist.findOne({
    user: req.user._id,
  });

  if (!wishlist) {
    throw new ApiError(
      404,
      "Wishlist not found"
    );
  }

  wishlist.products =
    wishlist.products.filter(
      (id) =>
        id.toString() !==
        req.params.productId
    );

  await wishlist.save();

  res.status(200).json(
    new ApiResponse(
      200,
      "Product removed successfully"
    )
  );
};

/* -------------------------------------------------------------------------- */
/*                              CLEAR WISHLIST                                */
/* -------------------------------------------------------------------------- */

export const clearWishlist = async (
  req,
  res
) => {
  const wishlist = await Wishlist.findOne({
    user: req.user._id,
  });

  if (!wishlist) {
    throw new ApiError(
      404,
      "Wishlist not found"
    );
  }

  wishlist.products = [];

  await wishlist.save();

  res.status(200).json(
    new ApiResponse(
      200,
      "Wishlist cleared successfully"
    )
  );
};

/* -------------------------------------------------------------------------- */
/*                              WISHLIST COUNT                                */
/* -------------------------------------------------------------------------- */

export const wishlistCount = async (
  req,
  res
) => {
  const wishlist = await Wishlist.findOne({
    user: req.user._id,
  });

  res.status(200).json(
    new ApiResponse(
      200,
      "Wishlist count fetched",
      {
        count:
          wishlist?.products.length || 0,
      }
    )
  );
};