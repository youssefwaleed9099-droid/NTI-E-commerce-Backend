const express = require("express");
const router = express.Router();

const { authenticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

const {
  getAllSubcategories,
  getSubcategoryById,
  addSubcategory,
  updateSubcategory,
  deleteSubcategory,
} = require("../controllers/subcategory.controller");

router.get("/", authenticate, authorize("admin"), getAllSubcategories);
router.get("/:id", getSubcategoryById);
router.post(
  "/:category/subcategories",
  authenticate,
  authorize("admin"),
  addSubcategory,
);
router.put("/:id", authenticate, authorize("admin"), updateSubcategory);

router.delete("/:id", authenticate, authorize("admin"), deleteSubcategory);

module.exports = router;
