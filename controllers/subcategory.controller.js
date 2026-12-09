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
    const { category: categoryName } = req.params;
    const { name, slug, isActive } = req.body;

    const parentCategory = await Category.findOne({
      name: { $regex: new RegExp(`^${categoryName}$`, "i") },
      isDeleted: false,
    });

    if (!parentCategory) {
      return res
        .status(404)
        .json({ message: "Category not found with this name" });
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

    const { name, slug, category: categoryName, isActive } = req.body;
    const updateData = {};

    if (categoryName) {
      const parentCategory = await Category.findOne({
        name: categoryName,
        isDeleted: false,
      });
      if (!parentCategory) {
        return res.status(404).json({ message: "Category not found" });
      }
      updateData.category = parentCategory._id;
    }

    if (name !== undefined) updateData.name = name;
    if (slug !== undefined) updateData.slug = slug;
    if (isActive !== undefined) updateData.isActive = isActive;

    const mySubcategory = await Subcategory.findOneAndUpdate(
      { _id: subcategoryId, isDeleted: false },
      updateData,
      { new: true },
    );
    if (!mySubcategory) {
      return res
        .status(404)
        .json({ message: "Subcategory not found or deleted" });
    }
    res.status(200).json({
      message: "Subcategory updated successfully",
      data: mySubcategory,
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: err.message });
    }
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
