const Category = require("../models/category.model");
const Subcategory = require("../models/subcategory.model");

// ================== Subcategory CRUD operations ==================

exports.getAllSubcategories = async (req, res) => {
  try {
    const mySubcategory = await Subcategory.find({ isDeleted: false }).populate(
      "category",
      "name slug",
    );
    res
      .status(200)
      .json({ message: "List all subcateogries", data: mySubcategory });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getSubcategoryById = async (req, res) => {
  try {
    const subcategoryId = req.params.id;
    if (!subcategoryId) {
      return res.status(400).json({ message: "Subcategory Id is required" });
    }
    const mySubcategory = await Subcategory.findOne({
      _id: subcategoryId,
      isDeleted: false,
    });
    if (!mySubcategory) {
      return res.status(404).json({ message: "Subcategory not found" });
    }
    res.status(200).json({ message: "show subcategory", data: mySubcategory });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addSubcategory = async (req, res) => {
  try {
    const { category } = req.params;
    const { name, slug, isActive, isDeleted } = req.body;

    const parentCategory = await Category.findOne({
      slug: category,
      isDeleted: false,
    });

    if (!parentCategory) {
      return res.status(404).json({ message: "Category not found" });
    }

    const existingSubcategory = await Subcategory.findOne({
      name,
      category: parentCategory._id,
      isDeleted: false,
    });

    if (existingSubcategory) {
      return res
        .status(400)
        .json({ message: "Subcategory already exists in this category" });
    }

    const mySubcategory = await Subcategory.create({
      name,
      slug,
      category: parentCategory._id,
      isActive,
      isDeleted,
    });
    res
      .status(201)
      .json({ message: "Subcategory added successfully", data: mySubcategory });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateSubcategory = async (req, res) => {
  try {
    const subcategoryId = req.params.id;
    if (!subcategoryId) {
      return res
        .status(404)
        .json({ message: `Subcategory with id: ${subcategoryId} not found` });
    }
    const mySubcategory = await Subcategory.findByIdAndUpdate(
      subcategoryId,
      { ...req.body },
      { new: true },
    );
    res.status(200).json({
      message: "Subcategory updated successfully",
      data: mySubcategory,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteSubcategory = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedSubcategory = await Subcategory.findByIdAndUpdate(
      id,
      { isDeleted: true },
      { new: true },
    );
    if (!deletedSubcategory) {
      return res.status(404).json({ message: "FAQ not found" });
    }
    res
      .status(200)
      .json({ message: "FAQ deleted successfully", data: deletedSubcategory });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
