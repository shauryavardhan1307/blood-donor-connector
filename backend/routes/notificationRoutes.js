const express = require('express');
const { getNotifications, markAsRead, getUnreadCount } = require('../controllers/notificationController');
const { authenticate, authorize } = require('../middleware/auth');
const router = express.Router();

router.get('/', authenticate, authorize('donor'), getNotifications);
router.get('/unread-count', authenticate, authorize('donor'), getUnreadCount);
router.patch('/:id/read', authenticate, authorize('donor'), markAsRead);

module.exports = router;
