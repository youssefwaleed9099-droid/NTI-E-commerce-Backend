const express = require("express");
const router = express.Router();
const { authenticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");
const {
  createBackup,
  restoreDatabase,
} = require("../services/database.service");

router.post("/create-backup", authenticate, authorize("admin"), createBackup);
router.put("/restore", authenticate, authorize("admin"), restoreDatabase);

module.exports = router;
