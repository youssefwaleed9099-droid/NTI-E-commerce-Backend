const Testmonials = require("../models/testmonials.model");
const User = require("../models/user.model");

exports.getTestmonialsForAdmin = async (req, res) => {
  try {
    const userTest = await Testmonials.find();
    res.status(200).json({ message: "Show all testmonials", data: userTest });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTestmonialsForUser = async (req, res) => {
  try {
    const userTest = await Testmonials.find({ status: "Accepted" });
    res.status(200).json({ message: "Show all testmonials", data: userTest });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addTestmonial = async (req, res) => {
  try {
    const userId = req.user._id.toString();
    const name = req.user.username;
    const { rank, message } = req.body;

    const userTest = await Testmonials.create({
      user: userId,
      name,
      rank,
      message,
    });

    res.status(201).json({ message: "Testmonial added", data: userTest });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateTestmonialByAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: "Testimonial ID is required" });
    }

    const { status } = req.body;

    const updateTest = {};
    if (status) updateTest.status = status;

    const userTest = await Testmonials.findOneAndUpdate(
      { _id: id },
      updateTest,
      {
        new: true,
        runValidators: true,
      },
    );
    if (!userTest) {
      return res.status(404).json({ message: "Testmonial not found" });
    }
    res
      .status(200)
      .json({ message: "Testmonial status updated", data: userTest });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
