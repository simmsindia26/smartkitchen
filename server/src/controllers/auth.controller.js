import axios from "axios";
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
    authProvider: "LOCAL",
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
        avatar: user.avatar,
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

  if (user.authProvider === "GOOGLE" && !user.password) {
    throw new ApiError(
      400,
      "This account was registered using Google. Please sign in with Google."
    );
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
        avatar: user.avatar,
      },
      token,
    })
  );
});

export const googleAuth = asyncHandler(async (req, res) => {
  const { credential, accessToken, mode = "login" } = req.body;

  if (!credential && !accessToken) {
    throw new ApiError(400, "Google token is required");
  }

  let googleUser = null;

  try {
    if (credential) {
      // Verify Google ID Token using Google tokeninfo endpoint
      const googleResponse = await axios.get(
        `https://oauth2.googleapis.com/tokeninfo?id_token=${credential}`
      );
      googleUser = googleResponse.data;
    } else if (accessToken) {
      // Verify Access Token via UserInfo API
      const googleResponse = await axios.get(
        "https://www.googleapis.com/oauth2/v3/userinfo",
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );
      googleUser = googleResponse.data;
    }
  } catch (error) {
    throw new ApiError(401, "Google verification failed. Invalid or expired token.");
  }

  if (!googleUser || !googleUser.email) {
    throw new ApiError(400, "Could not retrieve email from Google account");
  }

  const { sub: googleId, email, given_name, family_name, name, picture } = googleUser;
  const normalizedEmail = email.toLowerCase().trim();

  let user = await User.findOne({ email: normalizedEmail });

  // Handle Login mode
  if (mode === "login") {
    if (!user) {
      throw new ApiError(
        404,
        "No account found with this email. Please register first."
      );
    }

    if (user.isActive === false) {
      throw new ApiError(403, "Account is disabled. Please contact support.");
    }

    // Update googleId and avatar if missing
    let modified = false;
    if (!user.googleId && googleId) {
      user.googleId = googleId;
      modified = true;
    }
    if (!user.avatar && picture) {
      user.avatar = picture;
      modified = true;
    }
    if (modified) {
      await user.save();
    }

    const token = generateToken(user._id);

    return res.status(200).json(
      new ApiResponse(200, "Google login successful", {
        user: {
          _id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
        },
        token,
      })
    );
  }

  // Handle Register mode
  if (mode === "register") {
    if (user) {
      throw new ApiError(
        400,
        "An account with this email already exists. Please sign in instead."
      );
    }

    const firstName = given_name || (name ? name.split(" ")[0] : "GoogleUser");
    const lastName = family_name || (name ? name.split(" ").slice(1).join(" ") : "");

    user = await User.create({
      firstName,
      lastName,
      email: normalizedEmail,
      googleId,
      avatar: picture || "",
      authProvider: "GOOGLE",
    });

    const token = generateToken(user._id);

    return res.status(201).json(
      new ApiResponse(201, "Google registration successful", {
        user: {
          _id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
        },
        token,
      })
    );
  }

  throw new ApiError(400, "Invalid authentication mode");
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
