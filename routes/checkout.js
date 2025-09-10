// routes/checkout.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { checkout } = require('../controllers/checkoutController');

router.post('/', auth, checkout);

module.exports = router;
