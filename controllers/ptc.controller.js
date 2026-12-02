const PTC = require("../models/ptc.model");

exports.getPTC = async (req, res) => {
  try {
    const getContent = await PTC.find();
    res.status(200).json({ message: "List all content", data: getContent });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addPTC = async (req, res) => {
  try {
    const { slug, content } = req.body;
    const addContent = await PTC.create({ slug, content });
    if (!slug || !content) {
      return res.status(400).json({ message: "Slug and content are required" });
    }
    res.status(201).json({ message: "PTC content add", data: addContent });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Slug already exists" });
    }
    res.status(500).json({ error: err.message });
  }
};

exports.updatePTC = async (req, res) => {
  try {
    const id = req.params.id;
    const { slug, content } = req.body;
    if (!id) {
      return res.status(404).json({ message: "ID is required" });
    }
    const updateContent = await PTC.findByIdAndUpdate(
      id,
      { slug, content },
      { new: true },
    );
    res
      .status(200)
      .json({ message: "PTC content updated", data: updateContent });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
