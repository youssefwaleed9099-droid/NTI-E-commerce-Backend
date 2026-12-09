const FAQ = require("../models/faq.model");

exports.getFaq = async (req, res) => {
  try {
    const { includeDeleted } = req.query;
    let filter = includeDeleted === true ? {} : { isDeleted: false };
    const myFaq = await FAQ.find(filter);
    res.status(200).json({ message: "List all FAQ", data: myFaq });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addFaq = async (req, res) => {
  try {
    const { question, answer } = req.body;
    const myFaq = await FAQ.create({ question, answer });
    res.status(201).json({ message: "FAQ added", data: myFaq });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateFaq = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) {
      return res.status(404).json({ message: "FAQ not found" });
    }
    const myFaq = await FAQ.findByIdAndUpdate(
      id,
      { ...req.body },
      { new: true },
    );
    res.status(200).json({ message: "FAQ updated", data: myFaq });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteFaq = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedFaq = await FAQ.findByIdAndUpdate(
      id,
      { isDeleted: true },
      { new: true },
    );
    if (!deletedFaq) {
      return res.status(404).json({ message: "FAQ not found" });
    }
    res
      .status(200)
      .json({ message: "FAQ deleted successfully", data: deletedFaq });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
