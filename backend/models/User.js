const mongoose = require('mongoose');
const { getDb } = require('../config/db');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['donor', 'patient', 'hospital', 'admin'], default: 'donor' },
  createdAt: { type: Date, default: Date.now }
});

let UserModel;
try {
  UserModel = mongoose.model('User');
} catch (e) {
  UserModel = mongoose.model('User', userSchema);
}

const User = {
  async findOne(query) {
    const { isMongo, jsonDb } = getDb();
    if (isMongo) return UserModel.findOne(query);
    
    const users = jsonDb.getAll('users');
    return users.find(u => {
      return Object.keys(query).every(key => u[key] === query[key]);
    });
  },
  async findById(id) {
    const { isMongo, jsonDb } = getDb();
    if (isMongo) return UserModel.findById(id);
    return jsonDb.getById('users', id);
  },
  async create(data) {
    const { isMongo, jsonDb } = getDb();
    if (isMongo) {
      const user = new UserModel(data);
      return user.save();
    }
    return jsonDb.create('users', data);
  }
};

module.exports = User;
