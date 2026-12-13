const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  getUserById,
  addUser,
  addAdmin,
  updateUserData,
  addUserAddress,
  getUserAddress,
  getUserProfile,
  updateUserAddress,
  deleteUserById,
  deleteUserAddress,
} = require("../controllers/user.contoller");

const { authenticate } = require("../middlewares/auth.middleware");
const { authorize } = require("../middlewares/role.middleware");

// User Data
router.post("/", addUser("user")); // signUp
router.post("/add-admin", authenticate, authorize("admin"), addAdmin); // add-admin
router.get("/", authenticate, authorize("admin"), getAllUsers);
router.get("/profile/me", authenticate, authorize("user"), getUserProfile);
router.get("/:id", authenticate, authorize("admin"), getUserById);
router.put("/:id", authenticate, authorize("user"), updateUserData);
router.delete("/:id", authenticate, authorize("admin"), deleteUserById);

// Address Data
router.post("/:id/addresses", authenticate, authorize("user"), addUserAddress);
// get address for one user
router.get("/:id/addresses", authenticate, getUserAddress);
router.put("/:id/addresses/:addressId", authenticate, updateUserAddress);
router.delete("/:id/addresses/:addressId", authenticate, deleteUserAddress);

module.exports = router;
