const Notification = require('../models/Notification');
const Donor = require('../models/Donor');

const getNotifications = async (req, res) => {
  try {
    const donor = await Donor.findOne({ userId: req.user.id });
    if (!donor) return res.status(404).json({ success: false, message: 'Donor profile not found' });

    const notifications = await Notification.find({ donorId: donor._id || donor.id });
    res.json({ success: true, message: 'Notifications retrieved', data: notifications });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(req.params.id, { status: 'read' }, { new: true });
    if (!notification) return res.status(404).json({ success: false, message: 'Notification not found' });
    res.json({ success: true, message: 'Notification marked as read', data: notification });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

const getUnreadCount = async (req, res) => {
  try {
    const donor = await Donor.findOne({ userId: req.user.id });
    if (!donor) return res.status(404).json({ success: false, message: 'Donor profile not found' });

    const count = await Notification.countDocuments({ donorId: donor._id || donor.id, status: 'sent' });
    res.json({ success: true, message: 'Unread count retrieved', data: { count } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

module.exports = { getNotifications, markAsRead, getUnreadCount };
