const express = require('express');
const router = express.Router();
const { applyForRoom, getMyAllocations, getAllAllocations, updateAllocation } = require('../controllers/allocationController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/apply', protect, applyForRoom);
router.get('/my', protect, getMyAllocations);
router.get('/', protect, adminOnly, getAllAllocations);
router.put('/:id', protect, adminOnly, updateAllocation);

module.exports = router;
