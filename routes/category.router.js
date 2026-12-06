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

router.get("/", getCategory);
router.get("/:slug", getCategorybySlug);
router.post("/", authenticate, authorize("admin"), addCategory);
router.put("/:id", authenticate, authorize("admin"), updateCategory);
router.delete("/:id", authenticate, authorize("admin"), deleteCategory);

module.exports = router;
