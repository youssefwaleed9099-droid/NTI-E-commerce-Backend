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

router.get("/get-products", getAllProducts);
router.get('/get-product/:id', getProductById)
router.post(
  "/:id/add-product",
  authenticate,
  authorize("admin"),
  upload.single("img"),
  addProduct,
);
router.put(
  "/update-product/:id",
  authenticate,
  authorize("admin"),
  updateProduct,
);
router.delete(
  "/delete-product/:id",
  authenticate,
  authorize("admin"),
  deleteProduct,
);

module.exports = router;
