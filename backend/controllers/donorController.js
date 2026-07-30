const Donor = require('../models/Donor');
const User = require('../models/User');
const { getCompatibleDonors } = require('../utils/compatibility');
const { checkEligibility } = require('../utils/eligibility');

const populateDonorDetails = async (donor) => {
  if (!donor) return null;
  const doc = donor._doc ? { ...donor._doc } : { ...donor };
  
  if (!doc.name || !doc.phone) {
    const userId = doc.userId?._id || doc.userId || doc.userIdStr;
    if (userId) {
      const user = await User.findById(userId);
      if (user) {
        doc.name = doc.name || user.name;
        doc.phone = doc.phone || user.phone;
      }
    }
  }
  doc.name = doc.name || 'Anonymous Donor';
  return doc;
};

const populateDonorsList = async (donorsList) => {
  return Promise.all((donorsList || []).map(populateDonorDetails));
};

const registerDonor = async (req, res) => {
  try {
    const existing = await Donor.findOne({ userId: req.user.id });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Donor profile already exists for this user' });
    }

    const user = await User.findById(req.user.id);

    const donorData = {
      ...req.body,
      userId: req.user.id,
      userIdStr: req.user.id,
      name: user ? user.name : 'Anonymous Donor',
      phone: user ? user.phone : '',
      isAvailable: true,
      donationCount: 0
    };

    const donor = await Donor.create(donorData);
    const populated = await populateDonorDetails(donor);

    res.status(201).json({ success: true, message: 'Donor registered successfully', data: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const updateDonor = async (req, res) => {
  try {
    const donor = await Donor.findOne({ userId: req.user.id });
    if (!donor) return res.status(404).json({ success: false, message: 'Donor profile not found' });

    const updated = await Donor.findByIdAndUpdate(donor._id || donor.id, req.body, { new: true });
    const populated = await populateDonorDetails(updated);
    res.json({ success: true, message: 'Donor profile updated', data: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const toggleAvailability = async (req, res) => {
  try {
    const donor = await Donor.findOne({ userId: req.user.id });
    if (!donor) return res.status(404).json({ success: false, message: 'Donor profile not found' });

    const updated = await Donor.findByIdAndUpdate(donor._id || donor.id, { isAvailable: !donor.isAvailable }, { new: true });
    const populated = await populateDonorDetails(updated);
    res.json({ success: true, message: `Availability status set to ${populated.isAvailable}`, data: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const searchDonors = async (req, res) => {
  try {
    const { bloodGroup, city, pincode } = req.query;
    
    let query = {};
    if (bloodGroup) {
      const compatible = getCompatibleDonors(bloodGroup);
      query.bloodGroup = { $in: compatible };
    }
    if (city) query.city = city;
    if (pincode) query.pincode = pincode;

    const rawDonors = await Donor.find(query);
    const populatedDonors = await populateDonorsList(rawDonors);
    
    const eligibleDonors = populatedDonors.filter(d => {
      const { eligible } = checkEligibility(d);
      return eligible;
    });

    res.json({ success: true, message: 'Donors retrieved', data: eligibleDonors });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const getDonorProfile = async (req, res) => {
  try {
    const donor = await Donor.findById(req.params.id);
    if (!donor) return res.status(404).json({ success: false, message: 'Donor not found' });
    const populated = await populateDonorDetails(donor);
    res.json({ success: true, message: 'Donor retrieved', data: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const getAllDonors = async (req, res) => {
  try {
    const rawDonors = await Donor.find({});
    const populated = await populateDonorsList(rawDonors);
    res.json({ success: true, message: 'All donors retrieved', data: populated });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

module.exports = { registerDonor, updateDonor, toggleAvailability, searchDonors, getDonorProfile, getAllDonors };
