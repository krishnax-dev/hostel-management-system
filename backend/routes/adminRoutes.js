const express = require('express');
const router = express.Router();
const { getAllStudents, getDashboardStats, deleteStudent } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/students', protect, adminOnly, getAllStudents);
router.get('/stats', protect, adminOnly, getDashboardStats);
router.delete('/students/:id', protect, adminOnly, deleteStudent);

module.exports = router;
