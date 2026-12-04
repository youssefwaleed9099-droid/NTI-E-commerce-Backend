const mongoose = require("mongoose");
const orderItemSchema = require("./orderItem.model");

const orederSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    items: [orderItemSchema],

    address_Snapshot: {
      label: { type: String },
      addressText: { type: String, required: true },
      phone: { type: String, required: true },
    },
    total: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: [
        "Pending",
        "Preparing",
        "Shipped",
        "Delivered",
        "Rejected",
        "Cancelled by Admin",
        "Cancelled by User",
        "Refund",
      ],
      default: "Pending",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Order", orederSchema);
