const Contact = require("../models/contact.model");

exports.getContacts = async (req, res) => {
  try {
    const myContacts = await Contact.find({ isSeen: false, isDeleted: false });
    res.status(200).json({ message: "List all contacts", data: myContacts });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const myContact = await Contact.create({
      name,
      email,
      message,
    });
    res.status(201).json({ message: "Contact added", data: myContact });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateContact = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, isSeen } = req.body;

    const updateData = {};
    if (status !== undefined) updateData.status = status;
    if (isSeen !== undefined) updateData.isSeen = isSeen;

    const myContact = await Contact.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!myContact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.status(200).json({ message: "Contact updated", data: myContact });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteContact = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedContact = await Contact.findByIdAndUpdate(
      id,
      { isDeleted: true },
      { new: true },
    );
    if (!deletedContact) {
      return res.status(404).json({ message: "FAQ not found" });
    }
    res
      .status(200)
      .json({ message: "FAQ deleted successfully", data: deletedContact });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
