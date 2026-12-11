const express = require("express");
const router = express.Router();
const { authenticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");
const {
  getCartForUser,
  addCartByUser,
  mergeGuestCart,
  updateCartByUser,
  removeItemfromCart,
} = require("../controllers/cart.controller");

router.get("/", authenticate, authorize("user"), getCartForUser);
router.post("/", authenticate, authorize("user"), addCartByUser);
router.post("/merge", authenticate, authorize("user"), mergeGuestCart);
router.put("/", authenticate, authorize("user"), updateCartByUser);
router.delete(
  "/:productId",
  authenticate,
  authorize("user"),
  removeItemfromCart,
);

module.exports = router;
