const categoryModel = require("../models/category.model");
const Product = require("../models/product.model");
const subcategoryModel = require("../models/subcategory.model");

exports.getAllProducts = async (req, res) => {
  try {
    const { category, includeDeleted } = req.query;
    let filter = includeDeleted === "true" ? {} : { isDeleted: false };
    if (category) {
      const parentCategory = await categoryModel.findOne({ slug: category });
      if (parentCategory) {
        const subcategories = await subcategoryModel.find({
          category: parentCategory._id,
          isDeleted: false,
        });
        const subcategoryIds = subcategories.map((sub) => sub._id);
        filter.subcategory = { $in: subcategoryIds };
      } else {
        return res
          .status(200)
          .json({ message: "Category not found", data: [] });
      }
    }

    const myProducts = await Product.find(filter).populate("subcategory");
    res.status(200).json({ message: "List all products", data: myProducts });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const productId = req.params.id;
    if (!productId) {
      return res.status(400).json({ message: "Product Id is required" });
    }
    const myProduct = await Product.findOne({
      _id: productId,
      isDeleted: false,
    }).populate("subcategory");
    if (!myProduct) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product found", data: myProduct });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addProduct = async (req, res) => {
  try {
    const {
      name,
      desc,
      price,
      stockQty,
      season,
      subcategory: subcategoryName,
    } = req.body;

    const img = req.file ? req.file.filename : null;

    if (!img) {
      return res.status(400).json({ message: "Product image is required" });
    }

    const subcategoryExist = await subcategoryModel.findOne({
      name: subcategoryName,
      isDeleted: false,
    });

    if (!subcategoryExist) {
      return res
        .status(404)
        .json({ message: "Subcategory not found with this name" });
    }

    const subcategoryId = subcategoryExist._id;

    const isAvailable = stockQty > 0;

    const myProduct = await Product.create({
      name,
      desc,
      price,
      stockQty,
      season,
      img,
      subcategory: subcategoryId,
      isAvailable,
    });
    res.status(201).json({ message: "Product added", data: myProduct });
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ error: err.message });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    if (!productId) {
      return res.status(400).json({ message: "Product is required" });
    }
    const {
      name,
      desc,
      price,
      stockQty,
      season,
      isNewArrival,
      isBestSeller,
      subcategory: subcategoryName,
    } = req.body;

    const updateData = {};
    if (subcategoryName) {
      const subcategoryExist = await subcategoryModel.findOne({
        name: subcategoryName,
        isDeleted: false,
      });
      if (!subcategoryExist) {
        return res
          .status(404)
          .json({ message: "Subcategory not found with this name" });
      }
      updateData.subcategory = subcategoryExist._id;
    }

    if (name !== undefined) updateData.name = name;
    if (desc !== undefined) updateData.desc = desc;
    if (price !== undefined) updateData.price = price;
    if (season !== undefined) updateData.season = season;
    if (isNewArrival !== undefined) updateData.isNewArrival = isNewArrival;
    if (isBestSeller !== undefined) updateData.isBestSeller = isBestSeller;

    if (stockQty !== undefined) {
      updateData.stockQty = stockQty;
      updateData.isAvailable = stockQty > 0;
    }

    if (req.file) {
      updateData.img = req.file.filename;
    }

    const myProduct = await Product.findOneAndUpdate(
      { _id: productId, isDeleted: false },
      updateData,
      { new: true, runValidators: true },
    );

    if (!myProduct) {
      return res.status(404).json({ message: "Product not found or deleted" });
    }

    res.status(200).json({ message: "Product updated", data: myProduct });
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: err.message });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    if (!productId) {
      return res.status(404).json({ message: "Product not found" });
    }
    const deleteProduct = await Product.findByIdAndUpdate(
      productId,
      { isDeleted: true },
      { new: true },
    );
    res.status(200).json({ message: "Product deleted", data: deleteProduct });
  } catch (err) {
    res.status(500).json({ error: err.messages });
  }
};
