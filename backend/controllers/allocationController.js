const Allocation = require('../models/Allocation');
const Room = require('../models/Room');

// @desc    Apply for a room (Student)
// @route   POST /api/allocations/apply
// @access  Student
const applyForRoom = async (req, res) => {
  try {
    const { roomId } = req.body;
    const studentId = req.user._id;

    // Check for existing active application
    const existing = await Allocation.findOne({
      student: studentId,
      status: { $in: ['pending', 'approved'] }
    });
    if (existing) {
      return res.status(400).json({ success: false, message: 'You already have an active application or allocation' });
    }

    const room = await Room.findById(roomId);
    if (!room) return res.status(404).json({ success: false, message: 'Room not found' });
    if (room.status !== 'available') {
      return res.status(400).json({ success: false, message: 'This room is not available' });
    }

    const allocation = await Allocation.create({ student: studentId, room: roomId });
    await allocation.populate('room student', '-password');

    res.status(201).json({ success: true, message: 'Application submitted successfully', data: allocation });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get student's own allocations
// @route   GET /api/allocations/my
// @access  Student
const getMyAllocations = async (req, res) => {
  try {
    const allocations = await Allocation.find({ student: req.user._id })
      .populate('room')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: allocations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all allocations (Admin)
// @route   GET /api/allocations
// @access  Admin
const getAllAllocations = async (req, res) => {
  try {
    const { status } = req.query;
    let filter = {};
    if (status) filter.status = status;

    const allocations = await Allocation.find(filter)
      .populate('student', '-password')
      .populate('room')
      .sort({ createdAt: -1 });
    res.json({ success: true, count: allocations.length, data: allocations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update allocation status (Admin)
// @route   PUT /api/allocations/:id
// @access  Admin
const updateAllocation = async (req, res) => {
  try {
    const { status, remarks } = req.body;
    const allocation = await Allocation.findById(req.params.id).populate('room');
    if (!allocation) return res.status(404).json({ success: false, message: 'Allocation not found' });

    const previousStatus = allocation.status;
    allocation.status = status;
    allocation.remarks = remarks || allocation.remarks;

    if (status === 'approved' && previousStatus !== 'approved') {
      allocation.allocationDate = new Date();
      await Room.findByIdAndUpdate(allocation.room._id, { $inc: { occupiedCount: 1 } });
    }

    if (status === 'vacated' && previousStatus === 'approved') {
      allocation.vacateDate = new Date();
      const room = await Room.findById(allocation.room._id);
      if (room && room.occupiedCount > 0) {
        await Room.findByIdAndUpdate(allocation.room._id, { $inc: { occupiedCount: -1 } });
      }
    }

    await allocation.save();
    await allocation.populate('student room', '-password');

    res.json({ success: true, message: 'Allocation updated', data: allocation });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { applyForRoom, getMyAllocations, getAllAllocations, updateAllocation };
