const express = require("express");
const router = express.Router();
const {
  getTestmonialsForUser,
  getTestmonialsForAdmin,
  addTestmonial,
  updateTestmonialByAdmin,
} = require("../controllers/testmonials.controller");

const { authenticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/", getTestmonialsForUser);
router.get("/admin", authenticate, authorize("admin"), getTestmonialsForAdmin);
router.post("/", authenticate, authorize("user"), addTestmonial);
router.put("/admin/:id", authenticate, authorize("admin"), updateTestmonialByAdmin);

module.exports = router;
