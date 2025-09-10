// controllers/checkoutController.js
const { CartItem, Product, Order } = require('../models');

const checkout = async (req, res) => {
  const userId = req.user.id;
  const items = await CartItem.findAll({ where: { userId }, include: [{ model: Product }]});
  if (!items.length) return res.status(400).json({ message: 'Cart empty' });

  // calculate totals
  const subtotal = items.reduce((s, it) => s + (it.quantity * it.product.price), 0);
  const tax = +(subtotal * 0.10).toFixed(2);
  const total = +(subtotal + tax).toFixed(2);

  // simulate order creation and clear cart
  const orders = [];
  for (const it of items) {
    const ord = await Order.create({
      userId,
      productId: it.productId,
      quantity: it.quantity,
      total: +(it.product.price * it.quantity).toFixed(2),
      status: 'completed'
    });
    orders.push(ord);
    await it.destroy(); // empty cart
  }

  res.json({ message: 'Checkout successful (simulated)', summary: { subtotal, tax, total }, orders });
};

module.exports = { checkout };
