const express = require("express");
const router = express.Router();
const {
  getFaq,
  addFaq,
  updateFaq,
  deleteFaq,
} = require("../controllers/faq.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/get-faq", getFaq);
router.post("/add-faq", authenticate, authorize("admin"), addFaq);
router.put("/update-faq/:id", authenticate, authorize("admin"), updateFaq);
router.delete("/delete-faq/:id", authenticate, authorize("admin"), deleteFaq);

module.exports = router;
