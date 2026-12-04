const express = require("express");
const router = express.Router();
const { authenticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

const {
  getAllOrders,
  getOrderbyIdForUser,
  addOrder,
  updateOrder,
} = require("../controllers/order.controller");

router.get("/admin", authenticate, authorize("admin"), getAllOrders);
router.get("/user", authenticate, getOrderbyIdForUser);
router.post("/add-order", authenticate, addOrder);
router.put("/:id/update-order", updateOrder);

module.exports = router;
