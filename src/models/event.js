const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./user');

const Event = sequelize.define('Event', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
  category: { type: DataTypes.STRING, allowNull: false },
  venue: { type: DataTypes.STRING, allowNull: false },
  startTime: { type: DataTypes.DATE, allowNull: false },
  endTime: { type: DataTypes.DATE, allowNull: false },
}, {
  timestamps: true,
  validate: {
    checkDateRange() {
      if (this.startTime >= this.endTime) {
        throw new Error('startTime must be before endTime');
      }
    }
  }
});

Event.belongsTo(User, { as: 'organizer', foreignKey: 'organizerId' });

module.exports = Event;
