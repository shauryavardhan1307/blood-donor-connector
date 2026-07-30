const Request = require('../models/Request');
const Donor = require('../models/Donor');
const User = require('../models/User');
const Notification = require('../models/Notification');
const { getCompatibleDonors } = require('../utils/compatibility');
const { checkEligibility } = require('../utils/eligibility');

const createRequest = async (req, res) => {
  try {
    const { bloodGroup, unitsNeeded, city, pincode, urgency, message, requesterName } = req.body;
    
    let finalRequesterName = requesterName;
    if (!finalRequesterName && req.user?.id) {
      const user = await User.findById(req.user.id);
      if (user) finalRequesterName = user.name;
    }
    finalRequesterName = finalRequesterName || 'Emergency Patient';

    const newRequest = await Request.create({
      requesterId: req.user.id,
      requesterName: finalRequesterName,
      bloodGroup,
      unitsNeeded: Number(unitsNeeded) || 1,
      city,
      pincode,
      urgency: urgency || 'moderate',
      message: message || 'Urgent requirement for blood.',
      status: 'open',
      matchedDonors: []
    });

    // Match donors
    const compatibleGroups = getCompatibleDonors(bloodGroup);
    const potentialDonors = await Donor.find({ 
      bloodGroup: { $in: compatibleGroups },
      city: city 
    });

    const eligibleDonors = potentialDonors.filter(d => checkEligibility(d).eligible);
    const matchedIds = eligibleDonors.map(d => d._id || d.id);
    
    if (matchedIds.length > 0) {
      await Request.findByIdAndUpdate(newRequest._id || newRequest.id, { matchedDonors: matchedIds });
      
      for (const donorId of matchedIds) {
        await Notification.create({
          donorId: donorId,
          requestId: newRequest._id || newRequest.id,
          message: `Urgent! Blood group ${bloodGroup} needed in ${city}.`,
          type: 'in-app'
        });
      }
    }

    res.status(201).json({ success: true, message: 'Request created and donors notified', data: newRequest });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const getRequests = async (req, res) => {
  try {
    const { status, city } = req.query;
    let query = {};
    if (status) query.status = status;
    if (city) query.city = city;
    
    const requests = await Request.find(query);
    res.json({ success: true, message: 'Requests retrieved', data: requests });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const getRequestById = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);
    if (!request) return res.status(404).json({ success: false, message: 'Request not found' });
    res.json({ success: true, message: 'Request retrieved', data: request });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const updateRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const request = await Request.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!request) return res.status(404).json({ success: false, message: 'Request not found' });
    res.json({ success: true, message: 'Status updated', data: request });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const respondToRequest = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);
    if (!request) return res.status(404).json({ success: false, message: 'Request not found' });
    
    res.json({ success: true, message: 'Successfully responded to request', data: request });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

module.exports = { createRequest, getRequests, getRequestById, updateRequestStatus, respondToRequest };
