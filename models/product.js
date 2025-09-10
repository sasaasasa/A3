// models/product.js
const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Product extends Model {}
Product.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  image: { type: DataTypes.STRING },
  category: { type: DataTypes.STRING },
  price: { type: DataTypes.FLOAT, allowNull: false },
  rating: { type: DataTypes.FLOAT, defaultValue: 0.0 },
  featured: { type: DataTypes.BOOLEAN, defaultValue: false },
  stock: { type: DataTypes.INTEGER, defaultValue: 9999 }
}, { sequelize, modelName: 'product', timestamps: true });

module.exports = Product;
