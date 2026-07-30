const express = require('express');
const { createRequest, getRequests, getRequestById, updateRequestStatus, respondToRequest } = require('../controllers/requestController');
const { authenticate, authorize } = require('../middleware/auth');
const router = express.Router();

router.post('/', authenticate, createRequest);
router.get('/', authenticate, getRequests);
router.get('/:id', authenticate, getRequestById);
router.patch('/:id/status', authenticate, updateRequestStatus);
router.post('/:id/respond', authenticate, authorize('donor'), respondToRequest);

module.exports = router;
