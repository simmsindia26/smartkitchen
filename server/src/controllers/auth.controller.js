import User from "../models/User.js";
import Order from "../models/Order.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";
import generateToken from "../utils/generateToken.js";

export const register = asyncHandler(async (req, res) => {
  const {
    firstName,
    lastName,
    email,
    phone,
    password,
  } = req.body;

  const exists = await User.findOne({ email });

  if (exists) {
    throw new ApiError(400, "Email already exists");
  }

  const user = await User.create({
    firstName,
    lastName,
    email,
    phone,
    password,
  });

  const token = generateToken(user._id);

  res.status(201).json(
    new ApiResponse(201, "Registration Successful", {
      user: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
      },
      token,
    })
  );
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    throw new ApiError(401, "Invalid Email or Password");
  }

  const isMatch = await user.comparePassword(password);

  if (!isMatch) {
    throw new ApiError(401, "Invalid Email or Password");
  }

  const token = generateToken(user._id);

  res.status(200).json(
    new ApiResponse(200, "Login Successful", {
      user: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
      },
      token,
    })
  );
});

export const getProfile = asyncHandler(async (req, res) => {
  res.status(200).json(
    new ApiResponse(
      200,
      "Profile Retrieved Successfully",
      req.user
    )
  );
});

export const getCustomers = async (req, res) => {

  const users = await User.find({
    role: "USER",
  }).sort({
    createdAt: -1,
  });

  const customers = await Promise.all(

    users.map(async (user) => {

      const orders = await Order.find({
        user: user._id,
      });

      const totalOrders = orders.length;

      const totalSpent = orders.reduce(
        (sum, order) => sum + order.total,
        0
      );

      return {
        _id: user._id,

        firstName: user.firstName,

        lastName: user.lastName,

        email: user.email,

        phone: user.phone,

        avatar: user.avatar,

        totalOrders,

        totalSpent,

        createdAt: user.createdAt,
      };

    })

  );

  return res.json(
    new ApiResponse(
      200,
      "Customers fetched successfully",
      customers
    )
  );

};