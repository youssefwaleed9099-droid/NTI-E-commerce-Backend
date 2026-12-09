const express = require("express");
const router = express.Router();

const {
  addContact,
  getContacts,
  updateContact,
  deleteContact,
} = require("../controllers/contact.controller");
const { authenticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

router.post("/", addContact);
router.get("/", authenticate, authorize("admin"), getContacts);
router.put("/:id", authenticate, authorize("admin"), updateContact);

router.delete("/:id", authenticate, authorize("admin"), deleteContact);

module.exports = router;
