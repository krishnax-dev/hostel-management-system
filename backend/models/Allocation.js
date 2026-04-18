const mongoose = require('mongoose');

const allocationSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  room: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Room',
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'vacated'],
    default: 'pending'
  },
  applicationDate: {
    type: Date,
    default: Date.now
  },
  allocationDate: {
    type: Date
  },
  vacateDate: {
    type: Date
  },
  remarks: {
    type: String,
    trim: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Allocation', allocationSchema);
