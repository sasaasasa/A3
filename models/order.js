// models/order.js
const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Order extends Model {}
Order.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  productId: { type: DataTypes.INTEGER, allowNull: false },
  quantity: { type: DataTypes.INTEGER, defaultValue: 1 },
  total: { type: DataTypes.FLOAT, allowNull: false },
  status: { type: DataTypes.STRING, defaultValue: 'completed' } // simulated
}, { sequelize, modelName: 'order', timestamps: true });

module.exports = Order;
