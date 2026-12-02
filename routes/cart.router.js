const express = require("express");
const router = express.Router();
const { authenticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");
const {
  getAllCartsForAdmin,
  getCartForUser,
  addCartByUser,
  updateCartByUser,
  removeItemfromCart,
} = require("../controllers/cart.controller");

router.get("/admin", authenticate, authorize("admin"), getAllCartsForAdmin);
router.get("/user", authenticate, authorize("user"), getCartForUser);
router.post("/user", authenticate, authorize("user"), addCartByUser);
router.put("/user", authenticate, authorize("user"), updateCartByUser);
router.delete("/user", authenticate, authorize("user"), removeItemfromCart);

module.exports = router;
