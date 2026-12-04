const { getOrdersReport } = require("../controllers/report.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

const express = require("express");
const router = express.Router();

router.get("/get-report", authenticate, authorize("admin"), getOrdersReport);

module.exports = router;
