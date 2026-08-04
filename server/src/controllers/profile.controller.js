import Cart from "../models/Cart.js";
import Order from "../models/Order.js";
import Wishlist from "../models/Wishlist.js";
import ApiResponse from "../utils/ApiResponse.js";

export const getProfileDashboard = async (
  req,
  res
) => {

  const orders = await Order.countDocuments({
    user: req.user._id,
  });

  const wishlist =
    await Wishlist.findOne({
      user: req.user._id,
    });

  const cart =
    await Cart.findOne({
      user: req.user._id,
    });

  const recentOrders =
    await Order.find({
      user: req.user._id,
    })
      .sort({
        createdAt: -1,
      })
      .limit(5);

  return res.json(
    new ApiResponse(
      200,
      "Dashboard fetched successfully",
      {
        orders,

        wishlist:
          wishlist?.products.length || 0,

        cart:
          cart?.items.length || 0,

        recentOrders,
      }
    )
  );

};