const User = require('../models/User');
const Room = require('../models/Room');
const Allocation = require('../models/Allocation');

// @desc    Get all students (Admin)
// @route   GET /api/admin/students
// @access  Admin
const getAllStudents = async (req, res) => {
  try {
    const students = await User.find({ role: 'student' }).select('-password').sort({ createdAt: -1 });
    res.json({ success: true, count: students.length, data: students });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get dashboard stats (Admin)
// @route   GET /api/admin/stats
// @access  Admin
const getDashboardStats = async (req, res) => {
  try {
    const totalRooms = await Room.countDocuments();
    const availableRooms = await Room.countDocuments({ status: 'available' });
    const fullRooms = await Room.countDocuments({ status: 'full' });
    const maintenanceRooms = await Room.countDocuments({ status: 'maintenance' });
    const totalStudents = await User.countDocuments({ role: 'student' });
    const pendingApplications = await Allocation.countDocuments({ status: 'pending' });
    const approvedAllocations = await Allocation.countDocuments({ status: 'approved' });

    res.json({
      success: true,
      data: {
        totalRooms,
        availableRooms,
        fullRooms,
        maintenanceRooms,
        totalStudents,
        pendingApplications,
        approvedAllocations
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete a student (Admin)
// @route   DELETE /api/admin/students/:id
// @access  Admin
const deleteStudent = async (req, res) => {
  try {
    const student = await User.findById(req.params.id);
    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });
    if (student.role === 'admin') {
      return res.status(400).json({ success: false, message: 'Cannot delete admin user' });
    }
    await User.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getAllStudents, getDashboardStats, deleteStudent };
