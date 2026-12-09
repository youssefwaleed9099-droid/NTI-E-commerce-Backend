const express = require("express");
const router = express.Router();
const {
  getPTC,
  getPctBySlug,
  addPTC,
  updatePTC,
} = require("../controllers/ptc.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/:slug", getPctBySlug);
router.get("/", authenticate, authorize("admin"), getPTC);
router.post("/", authenticate, authorize("admin"), addPTC);
router.put("/:id", authenticate, authorize("admin"), updatePTC);

module.exports = router;
