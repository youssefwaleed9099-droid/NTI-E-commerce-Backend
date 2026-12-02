const express = require("express");
const router = express.Router();

const { authenticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

const {
  getAllSubcategories,
  addSubcategory,
  updateSubcategory,
  deleteSubcategory,
} = require("../controllers/subcategory.controller");

router.get("/get-subcategory", getAllSubcategories);
router.post(
  "/:category/add-subcategory",
  authenticate,
  authorize("admin"),
  addSubcategory,
);
router.put(
  "/update-subcategory/:id",
  authenticate,
  authorize("admin"),
  updateSubcategory,
);

router.delete(
  "/delete-subcategory",
  authenticate,
  authorize("admin"),
  deleteSubcategory,
);

module.exports = router;
