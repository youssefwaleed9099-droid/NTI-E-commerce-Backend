const express = require("express");
const router = express.Router();
const { authenticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

const {
  getAllOrders,
  getOrderbyId,
  addOrder,
  updateOrder,
  deleteOrder,
} = require("../controllers/order.controller");

module.exports = router;
