// server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { sequelize, Product } = require('./models');

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const checkoutRoutes = require('./routes/checkout');

const app = express();
app.use(cors());
app.use(express.json());

// routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/checkout', checkoutRoutes);

// simple landing
app.get('/', (req, res) => res.json({ message: 'Ecom backend running' }));

// sync and seed
const PORT = process.env.PORT || 4000;
(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true }); // in dev, use alter or force as needed
    console.log('DB connected');

    // seed sample products if none exist
    const count = await Product.count();
    if (count === 0) {
      await Product.bulkCreate([
        { name: 'Wireless Headset', description: 'Comfortable gaming headset', price: 59.99, image: '/images/headset.jpg', category: 'audio', featured: true, rating: 4.4 },
        { name: 'Mechanical Keyboard', description: 'RGB mechanical keyboard', price: 89.99, image: '/images/keyboard.jpg', category: 'accessories', featured: true, rating: 4.7 },
        { name: 'Gaming Mouse', description: 'High-precision mouse', price: 39.5, image: '/images/mouse.jpg', category: 'accessories', featured: false, rating: 4.3 }
      ]);
      console.log('Seeded products');
    }

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) { console.error('DB error', err); process.exit(1); }
})();
