const express = require("express");
const router = express.Router();
const { getPTC, addPTC, updatePTC } = require("../controllers/ptc.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.get("/get-ptc", getPTC);
router.post("/add-ptc", authenticate, authorize("admin"), addPTC);
router.put("/update-ptc/:id", authenticate, authorize("admin"), updatePTC);

module.exports = router;
