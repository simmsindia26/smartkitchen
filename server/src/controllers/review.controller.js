import Review from "../models/Review.js";
import Product from "../models/Product.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";

export const createReview = async (req, res) => {

  const { productId, rating, review } = req.body;

  const alreadyReviewed = await Review.findOne({
    product: productId,
    user: req.user._id,
  });

  if (alreadyReviewed) {
    throw new ApiError(400, "You have already reviewed this product.");
  }

  await Review.create({
    product: productId,
    user: req.user._id,
    rating,
    review,
  });

  const reviews = await Review.find({ product: productId });

  const numReviews = reviews.length;

  const averageRating =
    reviews.reduce((acc, item) => acc + item.rating, 0) /
    numReviews;

  await Product.findByIdAndUpdate(productId, {
    rating: averageRating,
    numReviews,
  });

  res.status(201).json(
    new ApiResponse(201, "Review added successfully")
  );

};

export const getReviews = async (req, res) => {

  const reviews = await Review.find()
    .populate("user", "firstName lastName")
    .populate("product", "name images")
    .sort({ createdAt: -1 });

  res.json(
    new ApiResponse(
      200,
      "Reviews fetched successfully",
      reviews
    )
  );

};

export const getProductReviews = async (req, res) => {

  const reviews = await Review.find({
    product: req.params.productId,
  })
    .populate(
      "user",
      "firstName lastName profileImage"
    )
    .sort({
      createdAt: -1,
    });

  return res.json(
    new ApiResponse(
      200,
      "Reviews fetched successfully",
      reviews
    )
  );

};

export const getReview = async (req, res) => {
  const review = await Review.findById(req.params.id)
    .populate("user", "firstName lastName email")
    .populate("product", "name slug sku images");

  if (!review) {
    throw new ApiError(404, "Review not found");
  }

  return res.json(
    new ApiResponse(
      200,
      "Review fetched successfully",
      review
    )
  );
};