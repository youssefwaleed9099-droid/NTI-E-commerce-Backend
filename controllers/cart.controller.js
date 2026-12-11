const Cart = require("../models/cart.model");
const Product = require("../models/product.model");

exports.getCartForUser = async (req, res) => {
  try {
    const { id: userId } = req.user._id;
    if (!userId) {
      return res.status(400).json({ message: "Cart id is required" });
    }
    const myCart = await Cart.findOne({ user: userId }).populate(
      "items.product",
    );
    if (!myCart) {
      return res.status(404).json({ message: "Cart not found" });
    }
    res.status(200).json({ message: "Show cart", data: myCart });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addCartByUser = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId, quantity } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    let myCart = await Cart.findOne({ user: userId });
    if (!myCart) {
      myCart = new Cart({ user: userId, items: [] });
    }

    const itemIndex = myCart.items.findIndex(
      (item) => item.product.toString() === productId,
    );

    if (itemIndex > -1) {
      myCart.items[itemIndex].quantity += Number(quantity) || 1;
    } else {
      myCart.items.push({
        product: productId,
        quantity: quantity || 1,
        priceWhenAdded: product.price,
      });
    }

    await myCart.save();
    res.status(201).json({ message: "item added to cart", data: myCart });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.mergeGuestCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const { items } = req.body;

    let userCart = await Cart.findOne({ user: userId });
    if (!userCart) {
      userCart = new Cart({ user: userId, items: [] });
    }

    items.forEach((guestItem) => {
      const existingItem = userCart.items.find(
        (item) => item.product.toString() === guestItem.productId,
      );
      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        userCart.items.push({
          product: guestItem.productId,
          quantity: guestItem.quantity,
          priceWhenAdded: guestItem.priceWhenAdded,
        });
      }
    });

    await userCart.save();
    res.status(200).json({ message: "Cart merged", data: userCart });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateCartByUser = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId } = req.params;
    const { quantity } = req.body;
    const myCart = await Cart.findOne({ user: userId });

    if (!myCart) {
      return res.status(404).json({ message: "cart not found" });
    }

    const item = myCart.items.find(
      (item) => item.product.toString() === productId,
    );
    if (!item) {
      return res.status(404).json({ message: "Item not found in cart" });
    }

    item.quantity = quantity;

    await myCart.save();

    res.status(200).json({ message: "Cart updated", data: myCart });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.removeItemfromCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId } = req.params;
    const myCart = await Cart.findOne({ user: userId });
    if (!myCart) {
      return res.status(404).json({ message: "cart not found" });
    }

    myCart.items = myCart.items.filter(
      (item) => item.product.toString() !== productId,
    );

    await myCart.save;
    res.status(200).json({ message: "item deleted from cart", data: myCart });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
