// routes/products.js
const express = require('express');
const router = express.Router();
const { getFeatured, getAll, getById } = require('../controllers/productController');

router.get('/featured', getFeatured);
router.get('/', getAll); // supports query params
router.get('/:id', getById);

module.exports = router;
