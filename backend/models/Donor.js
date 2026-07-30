const mongoose = require('mongoose');
const { getDb } = require('../config/db');
const { ALL_BLOOD_GROUPS } = require('../utils/compatibility');

const donorSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  bloodGroup: { type: String, enum: ALL_BLOOD_GROUPS, required: true },
  city: { type: String, required: true },
  pincode: { type: String, required: true },
  latitude: Number,
  longitude: Number,
  lastDonationDate: Date,
  isAvailable: { type: Boolean, default: true },
  verified: { type: Boolean, default: false },
  donationCount: { type: Number, default: 0 },
  age: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

let DonorModel;
try {
  DonorModel = mongoose.model('Donor');
} catch (e) {
  DonorModel = mongoose.model('Donor', donorSchema);
}

const Donor = {
  async findOne(query) {
    const { isMongo, jsonDb } = getDb();
    if (isMongo) return DonorModel.findOne(query).populate('userId', 'name email phone');
    const donors = jsonDb.getAll('donors');
    return donors.find(d => Object.keys(query).every(key => d[key] === query[key]));
  },
  async findById(id) {
    const { isMongo, jsonDb } = getDb();
    if (isMongo) return DonorModel.findById(id).populate('userId', 'name email phone');
    return jsonDb.getById('donors', id);
  },
  async find(query = {}) {
    const { isMongo, jsonDb } = getDb();
    if (isMongo) {
        let mQuery = DonorModel.find();
        if (query.bloodGroup && query.bloodGroup.$in) {
            mQuery = mQuery.where('bloodGroup').in(query.bloodGroup.$in);
        } else if (query.bloodGroup) {
            mQuery = mQuery.where('bloodGroup').equals(query.bloodGroup);
        }
        if (query.city) {
            mQuery = mQuery.where('city', new RegExp(query.city, 'i'));
        }
        if (query.pincode) {
            mQuery = mQuery.where('pincode', query.pincode);
        }
        return mQuery.populate('userId', 'name email phone');
    }
    
    return jsonDb.query('donors', d => {
        let match = true;
        if (query.bloodGroup && query.bloodGroup.$in) {
            match = match && query.bloodGroup.$in.includes(d.bloodGroup);
        } else if (query.bloodGroup) {
            match = match && d.bloodGroup === query.bloodGroup;
        }
        if (query.city) {
          match = match && (d.city || '').toLowerCase().includes(query.city.toLowerCase());
        }
        if (query.pincode) {
            match = match && d.pincode === query.pincode;
        }
        return match;
    });
  },
  async create(data) {
    const { isMongo, jsonDb } = getDb();
    if (isMongo) {
      const donor = new DonorModel(data);
      return donor.save();
    }
    return jsonDb.create('donors', data);
  },
  async findByIdAndUpdate(id, updates, options) {
    const { isMongo, jsonDb } = getDb();
    if (isMongo) return DonorModel.findByIdAndUpdate(id, updates, options);
    return jsonDb.update('donors', id, updates);
  }
};

module.exports = Donor;
