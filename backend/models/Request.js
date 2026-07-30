const mongoose = require('mongoose');
const { getDb } = require('../config/db');
const { ALL_BLOOD_GROUPS } = require('../utils/compatibility');

const requestSchema = new mongoose.Schema({
  requesterId: { type: String, required: true },
  requesterName: { type: String, required: true },
  bloodGroup: { type: String, enum: ALL_BLOOD_GROUPS, required: true },
  unitsNeeded: { type: Number, required: true },
  city: { type: String, required: true },
  pincode: { type: String, required: true },
  latitude: Number,
  longitude: Number,
  urgency: { type: String, enum: ['critical', 'moderate'], default: 'moderate' },
  status: { type: String, enum: ['open', 'in-progress', 'fulfilled', 'expired'], default: 'open' },
  matchedDonors: [{ type: String }],
  message: String,
  createdAt: { type: Date, default: Date.now }
});

let RequestModel;
try {
  RequestModel = mongoose.model('Request');
} catch (e) {
  RequestModel = mongoose.model('Request', requestSchema);
}

const Request = {
  async find(query = {}) {
    const { isMongo, jsonDb } = getDb();
    if (isMongo) return RequestModel.find(query);
    
    return jsonDb.query('requests', r => {
      let match = true;
      if (query.status) match = match && r.status === query.status;
      if (query.city) match = match && r.city.toLowerCase() === query.city.toLowerCase();
      if (query.requesterId) match = match && r.requesterId === query.requesterId;
      return match;
    });
  },
  async findById(id) {
    const { isMongo, jsonDb } = getDb();
    if (isMongo) return RequestModel.findById(id);
    return jsonDb.getById('requests', id);
  },
  async create(data) {
    const { isMongo, jsonDb } = getDb();
    if (isMongo) {
      const req = new RequestModel(data);
      return req.save();
    }
    return jsonDb.create('requests', data);
  },
  async findByIdAndUpdate(id, updates, options) {
    const { isMongo, jsonDb } = getDb();
    if (isMongo) return RequestModel.findByIdAndUpdate(id, updates, options);
    return jsonDb.update('requests', id, updates);
  }
};

module.exports = Request;
