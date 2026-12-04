const Order = require("../models/order.model");
const mongoose = require("mongoose");

exports.getOrdersReport = async (req, res) => {
  const { startDate, endDate } = req.query;
  const matchStage = {};
  if (startDate || endDate) {
    matchStage.createdAt = {};
    if (startDate) matchStage.createdAt.$gte = new Date(startDate);
    if (endDate) matchStage.createdAt.$lte = new Date(endDate);
  } else {
    return res
      .status(400)
      .json({ error: "You should insert start or end date" });
  }
  const summary = await Order.aggregate([
    { $match: matchStage },
    { $unwind: "$items" },

    {
      $lookup: {
        from: "users",
        localField: "user",
        foreignField: "_id",
        as: "user",
      },
    },
    { $unwind: "$user" },
    {
      $lookup: {
        from: "products",
        localField: "items.product",
        foreignField: "_id",
        as: "product",
      },
    },
    { $unwind: "$product" },
    {
      $addFields: {
        totalPrice: { $multiply: ["$items.price", "$items.quantity"] },
      },
    },
    {
      $facet: {
        overallOrders: [
          {
            $group: {
              _id: null,
              totalOrdersAmount: { $sum: "$totalPrice" },
              totalUnits: { $sum: "$items.quantity" },
              numberOfOrders: { $sum: 1 },
            },
          },
        ],
        topProduct: [
          {
            $group: {
              _id: "$product._id",
              name: { $first: "product.name" },
              revenue: { $sum: "$totalPrice" },
              quantitySold: { $sum: "$items.quantity" },
            },
          },
          { $sort: { revenue: -1 } },
          { $limit: 5 },
        ],
        topUser: [
          {
            $group: {
              _id: "$user._id",
              name: { $first: "$user.name" },
              email: { $first: "$user.email" },
              totalSpent: { $sum: "$totalPrice" },
              uniqueOrders: { $addToSet: "$_id" },
            },
          },
          {
            $project: {
              name: 1,
              email: 1,
              totalSpent: 1,
              totalOrders: { $size: "$uniqueOrders" },
            },
          },
          { $sort: { totalSpent: -1 } },
          { $limit: 5 },
        ],
        monthlyOrders: [
          {
            $group: {
              _id: {
                year: { $year: "$createdAt" },
                month: { $month: "$createdAt" },
              },
              totalRevenue: { $sum: "$totalPrice" },
              totalQuantity: { $sum: "$items.quantity" },
              totalOrders: { $sum: 1 },
            },
          },
          {
            $sort: { "_id.year": 1, "_id.month": 1 },
          },
        ],
      },
    },
  ]);
  res.status(200).json({
    message: `sales report from:${startDate}, to:${endDate}`,
    data: summary,
  });
};
