const Order = require("../models/order.model");
const Cart = require("../models/cart.model");
const Product = require("../models/product.model");
const User = require("../models/user.model");
const mongoose = require("mongoose");

exports.getAllOrders = async (req, res) => {
  try {
    const myOrders = await Order.find().populate("user");
    res.status(200).json({ message: "Show all orders", data: myOrders });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllOrdersForUser = async (req, res) => {
  try {
    const userId = req.user._id;
    const myOrders = await Order.find({ user: userId }).populate(
      "items.product",
    );
    res.status(200).json({ message: "Show all orders", data: myOrders });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getOrderbyIdForUser = async (req, res) => {
  try {
    const { id: orderId } = req.params;
    const userId = req.user._id;

    const myOrder = await Order.findById(orderId).populate("items.product");

    if (!myOrder) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (
      myOrder.user.toString() !== userId.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Access Denied" });
    }

    res.status(200).json({ message: "Order details", data: myOrder });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addOrder = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const userId = req.user._id;
    const { address_Snapshot } = req.body;
    if (!userId) {
      return res.status(400).json({ message: "User id is required" });
    }

    const userCart = await Cart.findOne({ user: userId }).populate(
      "items.product",
    );

    if (!userCart || userCart.items.length === 0) {
      throw new Error("Cart is empty");
    }

    let orderAddress = address_Snapshot;
    if (!orderAddress) {
      const user = await User.findById(userId);
      const defaultAddress = user.addresses.find(
        (addr) => addr.isDefault === true,
      );
      if (defaultAddress) {
        orderAddress = {
          label: defaultAddress.label,
          addressText: defaultAddress.addressText,
          phone: defaultAddress.phone,
        };
      } else if (user.addresses.length > 0) {
        orderAddress = {
          label: user.addresses[0].label,
          addressText: user.addresses[0].addressText,
          phone: user.addresses[0].phone,
        };
      } else {
        throw new Error("No address found. Please add an address first.");
      }
    }

    let totalPrice = 0;
    const orderItems = userCart.items.map((item) => {
      totalPrice += item.priceWhenAdded * item.quantity;
      return {
        product: item.product._id,
        quantity: item.quantity,
        price: item.priceWhenAdded,
      };
    });
    for (const item of userCart.items) {
      const myProduct = await Product.findOneAndUpdate(
        { _id: item.product._id, stockQty: { $gte: item.quantity } },
        { $inc: { stockQty: -item.quantity } },
        { new: true, session },
      );

      if (!myProduct) {
        throw new Error(
          "product not found or product stock less than quantity",
        );
      }

      if (myProduct.stockQty === 0) {
        await Product.findByIdAndUpdate(
          item.product._id,
          { isAvailable: false },
          { session },
        );
      }
    }

    const myOrder = await Order.create(
      [
        {
          user: userId,
          items: orderItems,
          address_Snapshot: orderAddress,
          total: totalPrice,
        },
      ],
      { session },
    );

    await Cart.findByIdAndDelete(userCart._id, { session });
    await session.commitTransaction();
    return res.status(201).json({ message: "Order created", data: myOrder });
  } catch (err) {
    await session.abortTransaction();
    res.status(500).json({ error: err.message });
  } finally {
    session.endSession();
  }
};

exports.updateOrder = async (req, res) => {
  try {
    const { id: orderId } = req.params;
    const { status } = req.body;
    const myOrder = await Order.findOneAndUpdate(
      { _id: orderId },
      { status: status },
      {
        new: true,
        runValidators: true,
      },
    );
    if (!myOrder) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json({ message: "Order status updated", data: myOrder });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.cancelUserOrder = async (req, res) => {
  try {
    const userId = req.user._id;
    const { id: orderId } = req.params;

    const myOrder = await Order.findOneAndUpdate(
      { _id: orderId, user: userId, status: "Pending" },
      { status: "Cancelled by User" },
      { new: true },
    );

    if (!myOrder) {
      return res
        .status(404)
        .json({ message: "Order not found or cannot be cancelled" });
    }

    res.status(200).json({ message: "Order cancelled", data: myOrder });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
