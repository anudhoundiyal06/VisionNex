const mongoose = require('mongoose');

const faceRegistrationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User reference is required'],
    unique: true
  },
  faceId: {
    type: String,
    required: [true, 'Face ID from EdenAI is required'],
    unique: true
  },
  faceEncoding: {
    type: [Number], // Face encoding vector from EdenAI
    required: [true, 'Face encoding is required']
  },
  registrationImages: [{
    imageUrl: {
      type: String,
      required: true
    },
    edenAIResponse: {
      type: mongoose.Schema.Types.Mixed, // Store full EdenAI response
      required: true
    },
    uploadDate: {
      type: Date,
      default: Date.now
    },
    confidence: {
      type: Number,
      min: 0,
      max: 100
    }
  }],
  qualityMetrics: {
    averageConfidence: {
      type: Number,
      min: 0,
      max: 100
    },
    imageCount: {
      type: Number,
      default: 0
    },
    lastQualityCheck: {
      type: Date,
      default: Date.now
    }
  },
  isActive: {
    type: Boolean,
    default: true
  },
  registeredAt: {
    type: Date,
    default: Date.now
  },
  lastRecognized: {
    type: Date
  },
  recognitionCount: {
    type: Number,
    default: 0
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

// Indexes for better performance
faceRegistrationSchema.index({ user: 1 });
faceRegistrationSchema.index({ faceId: 1 });
faceRegistrationSchema.index({ isActive: 1 });
faceRegistrationSchema.index({ 'qualityMetrics.averageConfidence': 1 });

// Pre-save middleware to update metrics
faceRegistrationSchema.pre('save', function(next) {
  if (this.registrationImages && this.registrationImages.length > 0) {
    const totalConfidence = this.registrationImages.reduce((sum, img) => sum + (img.confidence || 0), 0);
    this.qualityMetrics.averageConfidence = totalConfidence / this.registrationImages.length;
    this.qualityMetrics.imageCount = this.registrationImages.length;
    this.qualityMetrics.lastQualityCheck = new Date();
  }
  this.updatedAt = new Date();
  next();
});

// Method to update recognition stats
faceRegistrationSchema.methods.updateRecognitionStats = function() {
  this.lastRecognized = new Date();
  this.recognitionCount += 1;
  return this.save();
};

// Static method to find best matches
faceRegistrationSchema.statics.findPotentialMatches = async function(confidence = 0.8) {
  return this.find({
    isActive: true,
    'qualityMetrics.averageConfidence': { $gte: confidence * 100 }
  }).populate('user', 'name email role course batch division avatar');
};

module.exports = mongoose.model('FaceRegistration', faceRegistrationSchema);