const User = require("../models/user.model");

// ==================== CRUD for user ====================
exports.getAllUsers = async (req, res) => {
  try {
    const myUser = await User.find({ isDeleted: false });
    res.status(200).json({ message: "List all users:", data: myUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addUser = (role) => async (req, res) => {
  try {
    const { username, email, password, phone, role, addresses, isDeleted } =
      req.body;
    const myUser = await User.create({
      username,
      email,
      password,
      phone,
      role: role || "user",
      addresses: addresses || [],
      isDeleted,
    });
    res.status(201).json({ message: "User added", data: myUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addAdmin = async (req, res) => {
  try {
    const { username, email, password, phone } = req.body;
    const myAdmin = await User.create({
      username,
      email,
      password,
      phone,
      role: "admin",
    });
    res.status(201).json({ message: "Admin added", data: myAdmin });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const myUser = await User.findById(req.params.id);
    if (!myUser) {
      res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User found", data: myUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUserProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const myUser = await User.findById(userId).select("-password");
    if (!myUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "Profile data", data: myUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateUserData = async (req, res) => {
  try {
    const userId = req.params.id;
    if (!userId) {
      return res
        .status(404)
        .json({ message: `User with id ${userId} not exist` });
    }
    const myUser = await User.findByIdAndUpdate(
      userId,
      { ...req.body },
      { new: true },
    );
    res
      .status(200)
      .json({ message: `User with id ${userId} updated`, data: myUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteUserById = async (req, res) => {
  try {
    const { id: userId } = req.params;
    const myUser = await User.findByIdAndUpdate(
      userId,
      { isDeleted: true },
      { new: true },
    );
    if (!userId) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(201).json({
      message: `User with id ${userId} has been deleted`,
      data: myUser,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ============== Address controller ==============

// ============== CRUD For Addresses ==============

exports.addUserAddress = async (req, res) => {
  try {
    const userId = req.params.id;
    const { label, addressText, phone, isDefault } = req.body;

    const myUserAddress = await User.findById(userId);

    if (!userId) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!isDefault) {
      myUserAddress.addresses.forEach((address) => (address.isDefault = false));
    }

    myUserAddress.addresses.push({ label, addressText, phone, isDefault });

    await myUserAddress.save();

    res
      .status(200)
      .json({ message: "User address added", data: myUserAddress.addresses });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUserAddress = async (req, res) => {
  try {
    const { id: userId } = req.params;

    if (req.user.role !== "admin" && req.user._id.toString() !== userId) {
      return res.status(403).json({ message: "Access Denied" });
    }

    const myUser = await User.findById(userId).select("username addresses");
    if (!myUser) {
      return res.status(404).json({ message: "user not found" });
    }

    res.status(200).json({ message: "Show user address", data: myUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateUserAddress = async (req, res) => {
  try {
    const { id: userId, addressId } = req.params;
    const { label, addressText, phone, isDefault } = req.body;

    const myUserAddress = await User.findById(userId);
    if (!myUserAddress) {
      return res.status(404).json({ message: "User not found" });
    }

    const addressToUpdate = myUserAddress.addresses.id(addressId);
    if (!addressToUpdate) {
      return res.status(404).json({ message: "Address not found" });
    }

    if (isDefault) {
      myUserAddress.addresses.forEach((address) => (address.isDefault = false));
    }

    if (label) addressToUpdate.label = label;
    if (addressText) addressToUpdate.addressText = addressText;
    if (phone) addressToUpdate.phone = phone;
    if (isDefault !== undefined) addressToUpdate.isDefault = isDefault;

    await myUserAddress.save();

    res.status(200).json({
      message: "Address updated successfully",
      data: myUserAddress.addresses,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteUserAddress = async (req, res) => {
  try {
    const { id: userId, addressId } = req.params;
    const myUser = await User.findById(userId);
    if (!myUser) {
      return res.statu(404).json({ message: "User not found" });
    }
    const addressExist = myUser.addresses.id(addressId);
    if (!addressExist) {
      return res.status(404).json({ message: "Address not found" });
    }
    myUser.addresses.pull(addressId);

    await myUser.save;
    res
      .status(200)
      .json({ message: "Address Deleted", data: myUser.addresses });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
