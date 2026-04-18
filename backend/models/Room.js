const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  roomNumber: {
    type: String,
    required: [true, 'Room number is required'],
    unique: true,
    trim: true
  },
  type: {
    type: String,
    enum: ['single', 'double', 'triple', 'dormitory'],
    required: [true, 'Room type is required']
  },
  capacity: {
    type: Number,
    required: [true, 'Capacity is required'],
    min: 1
  },
  occupiedCount: {
    type: Number,
    default: 0
  },
  floor: {
    type: Number,
    required: [true, 'Floor is required']
  },
  facilities: [{
    type: String
  }],
  price: {
    type: Number,
    required: [true, 'Price per month is required']
  },
  status: {
    type: String,
    enum: ['available', 'full', 'maintenance'],
    default: 'available'
  },
  description: {
    type: String,
    trim: true
  }
}, { timestamps: true });

// Auto-update status based on occupancy
roomSchema.pre('save', function(next) {
  if (this.occupiedCount >= this.capacity) {
    this.status = 'full';
  } else if (this.status !== 'maintenance') {
    this.status = 'available';
  }
  next();
});

module.exports = mongoose.model('Room', roomSchema);
