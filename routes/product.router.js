const express = require("express");
const router = express.Router();
const { upload } = require("../middlewares/upload.milddleware");
const { authenticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");
const {
  getAllProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/product.controller");

router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.post(
  "/",
  // authenticate,
  // authorize("admin"),
  upload.single("img"),
  addProduct,
);
router.put(
  "/:id",
  // authenticate,
  // authorize("admin"),
  upload.single("img"),
  updateProduct,
);
router.delete(
  "/:id",
  // authenticate,
  //  authorize("admin"),
  deleteProduct,
);

module.exports = router;
