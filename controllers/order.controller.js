const Order = require("../models/order.model");

exports.getAllOrders = async (req, res) => {
  try {
    const myOrders = await Order.find().populate("user");
    res.status(200).json({ message: "Show all orders", data: myOrders });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getOrderbyId = async (req, res) => {
  try {
    const userId = req.user._id;
    if (!userId) {
      return res.status(404).json({ message: "User id is required" });
    }
    const myOrder = await Order.find({ user: userId }).populate(
      "items.product",
    );
    if (!myOrder) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.status(200).json({ message: "List all orders", data: myOrder });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addOrder = async (req, res) => {};

exports.updateOrder = async (req, res) => {};

exports.deleteOrder = async (req, res) => {};
