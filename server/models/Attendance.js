const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Student reference is required']
  },
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Teacher reference is required']
  },
  subject: {
    type: String,
    required: [true, 'Subject is required'],
    trim: true
  },
  course: {
    type: String,
    required: [true, 'Course is required']
  },
  batch: {
    type: String,
    required: [true, 'Batch is required']
  },
  division: {
    type: String,
    required: [true, 'Division is required']
  },
  date: {
    type: Date,
    required: [true, 'Date is required'],
    default: Date.now
  },
  timeSlot: {
    startTime: {
      type: String,
      required: [true, 'Start time is required']
    },
    endTime: {
      type: String,
      required: [true, 'End time is required']
    }
  },
  status: {
    type: String,
    enum: ['present', 'absent', 'late', 'excused'],
    required: [true, 'Attendance status is required']
  },
  markedBy: {
    type: String,
    enum: ['teacher', 'ai', 'kiosk', 'admin'],
    required: [true, 'Marking method is required']
  },
  markedAt: {
    type: Date,
    default: Date.now
  },
  location: {
    room: String,
    building: String,
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  notes: {
    type: String,
    maxlength: [500, 'Notes cannot exceed 500 characters']
  },
  
  // AI Recognition data
  recognitionData: {
    confidence: {
      type: Number,
      min: 0,
      max: 100
    },
    processingTime: Number, // in milliseconds
    imageUrl: String,
    algorithm: String
  },
  
  // Verification and audit
  verified: {
    type: Boolean,
    default: false
  },
  verifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  verifiedAt: Date,
  
  // Metadata
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Indexes for better query performance
attendanceSchema.index({ student: 1, date: 1 });
attendanceSchema.index({ teacher: 1, date: 1 });
attendanceSchema.index({ course: 1, batch: 1, division: 1, date: 1 });
attendanceSchema.index({ date: 1, status: 1 });

// Virtual for attendance percentage calculation
attendanceSchema.virtual('attendanceRate').get(function() {
  // This would be calculated at the application level
  return null;
});

// Pre-save middleware
attendanceSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

// Static method to calculate attendance percentage
attendanceSchema.statics.calculateAttendanceRate = async function(studentId, startDate, endDate) {
  const totalClasses = await this.countDocuments({
    student: studentId,
    date: { $gte: startDate, $lte: endDate }
  });
  
  const presentClasses = await this.countDocuments({
    student: studentId,
    date: { $gte: startDate, $lte: endDate },
    status: { $in: ['present', 'late'] }
  });
  
  return totalClasses > 0 ? (presentClasses / totalClasses) * 100 : 0;
};

module.exports = mongoose.model('Attendance', attendanceSchema);