// routes/cart.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getCart, addToCart, updateCart, removeFromCart } = require('../controllers/cartController');

router.use(auth);
router.get('/', getCart);
router.post('/', addToCart);
router.put('/:id', updateCart);
router.delete('/:id', removeFromCart);

module.exports = router;
