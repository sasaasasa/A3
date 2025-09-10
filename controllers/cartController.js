// controllers/cartController.js
const { CartItem, Product, Order } = require('../models');

const getCart = async (req, res) => {
  const userId = req.user.id;
  const items = await CartItem.findAll({
    where: { userId },
    include: [{ model: Product }]
  });
  const subtotal = items.reduce((s, it) => s + (it.quantity * it.product.price), 0);
  const tax = +(subtotal * 0.10).toFixed(2); // static 10% tax
  const total = +(subtotal + tax).toFixed(2);
  res.json({ items, summary: { subtotal, tax, total }});
};

const addToCart = async (req, res) => {
  const userId = req.user.id;
  const { productId, quantity = 1 } = req.body;
  const existing = await CartItem.findOne({ where: { userId, productId }});
  if (existing) {
    existing.quantity += Number(quantity);
    await existing.save();
    return res.json(existing);
  }
  const item = await CartItem.create({ userId, productId, quantity });
  res.json(item);
};

const updateCart = async (req, res) => {
  const userId = req.user.id;
  const { id } = req.params; // cart item id
  const { quantity } = req.body;
  const item = await CartItem.findOne({ where: { id, userId }});
  if (!item) return res.status(404).json({ message: 'Cart item not found' });
  item.quantity = Number(quantity);
  await item.save();
  res.json(item);
};

const removeFromCart = async (req, res) => {
  const userId = req.user.id;
  const { id } = req.params; // cart item id
  const item = await CartItem.findOne({ where: { id, userId }});
  if (!item) return res.status(404).json({ message: 'Cart item not found' });
  await item.destroy();
  res.json({ message: 'Removed' });
};

module.exports = { getCart, addToCart, updateCart, removeFromCart };
