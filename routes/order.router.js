const express = require("express");
const router = express.Router();
const { authenticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

const {
  getAllOrders,
  getAllOrdersForUser,
  getOrderbyIdForUser,
  addOrder,
  updateOrder,
  cancelUserOrder,
} = require("../controllers/order.controller");

router.get("/admin", authenticate, authorize("admin"), getAllOrders);
router.get("/user", authenticate, authorize("user"), getAllOrdersForUser);
router.get("/:id", authenticate, getOrderbyIdForUser);
router.post("/", authenticate, authorize("user"), addOrder);
router.put("/:id", authenticate, authorize("admin"), updateOrder);
router.delete("/:id", authenticate, authorize("user"), cancelUserOrder);

module.exports = router;
