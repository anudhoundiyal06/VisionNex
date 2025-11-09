const mongoose = require('mongoose');

const dailyTopicSchema = new mongoose.Schema({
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
  topic: {
    type: String,
    required: [true, 'Topic is required'],
    trim: true,
    maxlength: [200, 'Topic cannot exceed 200 characters']
  },
  description: {
    type: String,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  objectives: [{
    type: String,
    maxlength: [200, 'Objective cannot exceed 200 characters']
  }],
  resources: [{
    title: String,
    url: String,
    type: {
      type: String,
      enum: ['pdf', 'video', 'link', 'document', 'presentation']
    }
  }],
  homework: {
    assigned: {
      type: Boolean,
      default: false
    },
    description: String,
    dueDate: Date
  },
  syllabusProgress: {
    percentage: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    unit: String,
    chapter: String
  },
  attendanceCount: {
    present: { type: Number, default: 0 },
    absent: { type: Number, default: 0 },
    total: { type: Number, default: 0 }
  },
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

// Indexes
dailyTopicSchema.index({ teacher: 1, date: 1 });
dailyTopicSchema.index({ course: 1, batch: 1, division: 1, date: 1 });
dailyTopicSchema.index({ subject: 1, date: 1 });

// Pre-save middleware
dailyTopicSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

module.exports = mongoose.model('DailyTopic', dailyTopicSchema);