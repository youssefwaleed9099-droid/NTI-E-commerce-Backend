const express = require("express");
const router = express.Router();
const {
  getCategory,
  addCategory,
  updateCategory,
  getCategorybySlug,
  deleteCategory,
} = require("../controllers/category.controller");

const { authenticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/get-category", getCategory);
router.get("/get-category/:slug", getCategorybySlug);
router.post("/add-category", authenticate, authorize("admin"), addCategory);
router.put(
  "/update-category/:id",
  authenticate,
  authorize("admin"),
  updateCategory,
);
router.delete(
  "/delete-category/:id",
  authenticate,
  authorize("admin"),
  deleteCategory,
);

module.exports = router;
