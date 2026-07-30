const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Donor = require('../models/Donor');

const formatUserResponse = async (user) => {
  const userId = user._id || user.id;
  const donor = await Donor.findOne({ userId: userId });
  
  const baseUser = user._doc ? { ...user._doc } : { ...user };
  delete baseUser.password;

  return {
    ...baseUser,
    id: userId,
    _id: userId,
    isDonor: !!donor,
    isAvailable: donor ? donor.isAvailable : false,
    donationCount: donor ? (donor.donationCount || 0) : 0,
    bloodGroup: donor ? donor.bloodGroup : null,
    donorProfile: donor || null
  };
};

const register = async (req, res) => {
  try {
    const { name, email, phone, password, role } = req.body;
    
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email, and password are required' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'User with this email already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      phone: phone || '',
      password: hashedPassword,
      role: role || 'donor'
    });

    const token = jwt.sign({ id: user._id || user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    const userResp = await formatUserResponse(user);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: { token, user: userResp }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user._id || user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    const userResp = await formatUserResponse(user);

    res.json({
      success: true,
      message: 'Login successful',
      data: { token, user: userResp }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const googleLogin = async (req, res) => {
  try {
    let email = req.body.email;
    let name = req.body.name;
    let googleId = req.body.googleId;

    if (req.body.credential) {
      const decoded = jwt.decode(req.body.credential);
      if (decoded) {
        email = decoded.email;
        name = decoded.name;
        googleId = decoded.sub;
      }
    }

    if (!email) {
      return res.status(400).json({ success: false, message: 'Google authentication failed: missing email' });
    }

    let user = await User.findOne({ email });

    if (!user) {
      const dummyPassword = await bcrypt.hash(`google_${Date.now()}_${Math.random()}`, 10);
      user = await User.create({
        name: name || email.split('@')[0],
        email,
        phone: '',
        password: dummyPassword,
        role: 'donor'
      });
    }

    const token = jwt.sign({ id: user._id || user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    const userResp = await formatUserResponse(user);

    res.json({
      success: true,
      message: 'Google login successful',
      data: { token, user: userResp }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Google login failed', error: error.message });
  }
};

const firebaseAuth = async (req, res) => {
  try {
    const { email, name, firebaseUid } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: 'Firebase authentication failed: missing email' });
    }

    let user = await User.findOne({ email });

    if (!user) {
      const dummyPassword = await bcrypt.hash(`firebase_${Date.now()}_${Math.random()}`, 10);
      user = await User.create({
        name: name || email.split('@')[0],
        email,
        phone: '',
        password: dummyPassword,
        role: 'donor'
      });
    }

    const token = jwt.sign({ id: user._id || user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    const userResp = await formatUserResponse(user);

    res.json({
      success: true,
      message: 'Firebase authentication successful',
      data: { token, user: userResp }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Firebase auth failed', error: error.message });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    
    const userResp = await formatUserResponse(user);
    res.json({ success: true, data: userResp, message: 'Profile fetched' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

module.exports = { register, login, googleLogin, firebaseAuth, getProfile };
