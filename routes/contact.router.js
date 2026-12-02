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

router.post("/add-contact", addContact);
router.get("/get-contact", authenticate, authorize("admin"), getContacts);
router.put(
  "/update-contact/:id",
  authenticate,
  authorize("admin"),
  updateContact,
);

router.delete(
  "/delete-contact/:id",
  authenticate,
  authorize("admin"),
  deleteContact,
);

module.exports = router;
