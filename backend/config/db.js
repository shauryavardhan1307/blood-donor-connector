const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DATA_DIR = path.join(__dirname, '..', 'data');

class JsonDB {
  constructor() {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  }

  _getFilePath(collection) {
    return path.join(DATA_DIR, `${collection}.json`);
  }

  _readData(collection) {
    const filePath = this._getFilePath(collection);
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify([]));
      return [];
    }
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  }

  _writeData(collection, data) {
    const filePath = this._getFilePath(collection);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  }

  getAll(collection) {
    return this._readData(collection);
  }

  getById(collection, id) {
    const data = this._readData(collection);
    return data.find(item => item.id === id || item._id === id);
  }

  create(collection, doc) {
    const data = this._readData(collection);
    const newDoc = { _id: uuidv4(), createdAt: new Date().toISOString(), ...doc };
    data.push(newDoc);
    this._writeData(collection, data);
    return newDoc;
  }

  update(collection, id, updates) {
    const data = this._readData(collection);
    const index = data.findIndex(item => item.id === id || item._id === id);
    if (index === -1) return null;
    
    data[index] = { ...data[index], ...updates, updatedAt: new Date().toISOString() };
    this._writeData(collection, data);
    return data[index];
  }

  delete(collection, id) {
    const data = this._readData(collection);
    const filteredData = data.filter(item => item.id !== id && item._id !== id);
    if (data.length === filteredData.length) return false;
    
    this._writeData(collection, filteredData);
    return true;
  }

  query(collection, filterFn) {
    const data = this._readData(collection);
    return data.filter(filterFn);
  }
}

let dbInstance = null;
let useMongo = false;

const connect = async () => {
  if (process.env.MONGODB_URI) {
    try {
      await mongoose.connect(process.env.MONGODB_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log('MongoDB connected successfully');
      useMongo = true;
    } catch (error) {
      console.error('MongoDB connection error, falling back to JSON DB:', error);
      useMongo = false;
      dbInstance = new JsonDB();
    }
  } else {
    console.log('No MONGODB_URI provided, using JSON DB');
    useMongo = false;
    dbInstance = new JsonDB();
  }
};

const getDb = () => {
  return {
    isMongo: useMongo,
    jsonDb: dbInstance
  };
};

module.exports = { connect, getDb };
