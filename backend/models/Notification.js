const mongoose = require('mongoose');
const { getDb } = require('../config/db');

const notificationSchema = new mongoose.Schema({
  donorId: { type: String, required: true },
  requestId: { type: String, required: true },
  message: { type: String, required: true },
  type: { type: String, enum: ['email', 'sms', 'in-app'], default: 'in-app' },
  status: { type: String, enum: ['sent', 'read'], default: 'sent' },
  createdAt: { type: Date, default: Date.now }
});

let NotificationModel;
try {
  NotificationModel = mongoose.model('Notification');
} catch (e) {
  NotificationModel = mongoose.model('Notification', notificationSchema);
}

const Notification = {
  async find(query = {}) {
    const { isMongo, jsonDb } = getDb();
    if (isMongo) return NotificationModel.find(query).sort({ createdAt: -1 });
    
    return jsonDb.query('notifications', n => {
      let match = true;
      if (query.donorId) match = match && n.donorId === query.donorId;
      if (query.status) match = match && n.status === query.status;
      return match;
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },
  async create(data) {
    const { isMongo, jsonDb } = getDb();
    if (isMongo) {
      const notif = new NotificationModel(data);
      return notif.save();
    }
    return jsonDb.create('notifications', data);
  },
  async findByIdAndUpdate(id, updates, options) {
    const { isMongo, jsonDb } = getDb();
    if (isMongo) return NotificationModel.findByIdAndUpdate(id, updates, options);
    return jsonDb.update('notifications', id, updates);
  },
  async countDocuments(query) {
    const { isMongo, jsonDb } = getDb();
    if (isMongo) return NotificationModel.countDocuments(query);
    const all = await this.find(query);
    return all.length;
  }
};

module.exports = Notification;
