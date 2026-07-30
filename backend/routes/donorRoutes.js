const express = require('express');
const { registerDonor, updateDonor, toggleAvailability, searchDonors, getDonorProfile, getAllDonors } = require('../controllers/donorController');
const { authenticate, authorize } = require('../middleware/auth');
const router = express.Router();

router.post('/', authenticate, registerDonor);
router.put('/', authenticate, updateDonor);
router.patch('/availability', authenticate, toggleAvailability);
router.get('/search', authenticate, searchDonors);
router.get('/all', authenticate, authorize('admin'), getAllDonors);
router.get('/:id', authenticate, getDonorProfile);

module.exports = router;
