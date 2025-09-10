// controllers/productController.js
const { Product } = require('../models');
const { Op } = require('sequelize');

const getFeatured = async (req, res) => {
  const featured = await Product.findAll({ where: { featured: true }, limit: 10 });
  res.json({ featured });
};

const getAll = async (req, res) => {
  // optional filters: category, minPrice, maxPrice, q, page, limit, sort
  const { category, minPrice, maxPrice, q, page = 1, limit = 12, sort } = req.query;
  const where = {};
  if (category) where.category = category;
  if (minPrice) where.price = { ...(where.price || {}), [Op.gte]: Number(minPrice) };
  if (maxPrice) where.price = { ...(where.price || {}), [Op.lte]: Number(maxPrice) };
  if (q) where.name = { [Op.like]: `%${q}%` };

  const order = [];
  if (sort === 'price_asc') order.push(['price', 'ASC']);
  if (sort === 'price_desc') order.push(['price', 'DESC']);

  const offset = (page - 1) * limit;
  const { rows, count } = await Product.findAndCountAll({ where, order, limit: Number(limit), offset: Number(offset) });
  res.json({ products: rows, meta: { total: count, page: Number(page), limit: Number(limit) }});
};

const getById = async (req, res) => {
  const id = req.params.id;
  const p = await Product.findByPk(id);
  if (!p) return res.status(404).json({ message: 'Product not found' });
  res.json(p);
};

module.exports = { getFeatured, getAll, getById };
