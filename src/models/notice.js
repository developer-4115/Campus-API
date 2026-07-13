const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./user');

const Notice = sequelize.define('Notice', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false },
  category: { type: DataTypes.STRING, allowNull: false },
}, {
  timestamps: true,
});

Notice.belongsTo(User, { as: 'postedBy', foreignKey: 'postedById' });

module.exports = Notice;
