import Order from "../models/Order.js";
import Product from "../models/Product.js";
import Category from "../models/Category.js";
import User from "../models/User.js";
import Blog from "../models/Blog.js";
import Event from "../models/Event.js";
import Review from "../models/Review.js";

import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

export const getDashboardStats = asyncHandler(async (req, res) => {
  const [
    totalProducts,
    totalCategories,
    totalCustomers,
    totalBlogs,
    totalEvents,
    totalReviews,
    totalOrders,
  ] = await Promise.all([
    Product.countDocuments(),
    Category.countDocuments(),
    User.countDocuments({ role: "USER" }),
    Blog.countDocuments(),
    Event.countDocuments(),
    Review.countDocuments(),
    Order.countDocuments(),
  ]);

  const revenueResult = await Order.aggregate([
    {
      $match: {
        paymentStatus: "PAID",
      },
    },
    {
      $group: {
        _id: null,
        totalRevenue: {
          $sum: "$totalAmount",
        },
      },
    },
  ]);

  const totalRevenue =
    revenueResult.length > 0
      ? revenueResult[0].totalRevenue
      : 0;

  return res.status(200).json(
    new ApiResponse(200, "Dashboard Stats", {
      totalRevenue,
      totalOrders,
      totalProducts,
      totalCustomers,
      totalBlogs,
      totalEvents,
      totalCategories,
      totalReviews,
    })
  );
});

export const getRevenueAnalytics = asyncHandler(async (req, res) => {
  const revenue = await Order.aggregate([
    {
      $match: {
        paymentStatus: "PAID",
      },
    },
    {
      $group: {
        _id: {
          month: {
            $month: "$createdAt",
          },
        },
        revenue: {
          $sum: "$totalAmount",
        },
      },
    },
    {
      $sort: {
        "_id.month": 1,
      },
    },
  ]);

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const formatted = revenue.map((item) => ({
    month: months[item._id.month - 1],
    revenue: item.revenue,
  }));

  return res.status(200).json(
    new ApiResponse(
      200,
      "Revenue Analytics",
      formatted
    )
  );
});

export const getRecentOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find()
    .populate("customer", "firstName lastName")
    .sort({ createdAt: -1 })
    .limit(10);

  return res.status(200).json(
    new ApiResponse(
      200,
      "Recent Orders",
      orders
    )
  );
});

export const getActivities = asyncHandler(async (req, res) => {
  const activities = [];

  const products = await Product.find()
    .sort({ createdAt: -1 })
    .limit(5);

  products.forEach((product) => {
    activities.push({
      title: "New Product",
      description: `${product.name} added`,
      createdAt: product.createdAt,
    });
  });

  const blogs = await Blog.find()
    .sort({ createdAt: -1 })
    .limit(5);

  blogs.forEach((blog) => {
    activities.push({
      title: "Blog Published",
      description: blog.title,
      createdAt: blog.createdAt,
    });
  });

  activities.sort(
    (a, b) =>
      new Date(b.createdAt) -
      new Date(a.createdAt)
  );

  return res.status(200).json(
    new ApiResponse(
      200,
      "Recent Activities",
      activities.slice(0, 10)
    )
  );
});