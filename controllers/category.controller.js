const Category = require("../models/category.model");

exports.getCategory = async (req, res) => {
  try {
    const myCategory = await Category.find({ isDeleted: false });
    res.status(200).json({ message: "List all categories", data: myCategory });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addCategory = async (req, res) => {
  try {
    const { name, slug, isActive, isDeleted } = req.body;
    const myCategory = await Category.create({
      name,
      slug,
      isActive,
      isDeleted,
    });
    res.status(201).json({ message: "List all categories", data: myCategory });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getCategorybySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const myCategory = await Category.findOne({ slug: slug, isDeleted: false });
    if (!myCategory) {
      return res.status(404).json({ message: "Category not exist`" });
    }
    res.status(200).json({ message: "category slug found", data: myCategory });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateCategory = async (req, res) => {
  try {
    const categoryId = req.params.id;
    if (!categoryId) {
      return res.status(404).json({ message: "Category not found" });
    }
    const myCategory = await Category.findByIdAndUpdate(
      categoryId,
      { ...req.body },
      { new: true },
    );
    res.status(200).json({ message: "Category updated", data: myCategory });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedCategory = await Category.findByIdAndUpdate(
      id,
      { isDeleted: true },
      { new: true },
    );
    if (!deletedCategory) {
      return res.status(404).json({ message: "FAQ not found" });
    }
    res
      .status(200)
      .json({ message: "FAQ deleted successfully", data: deletedCategory });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
