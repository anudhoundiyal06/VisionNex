const mongoose = require('mongoose');

const kioskSessionSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true,
    unique: true,
    default: () => `kiosk_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  },
  kioskLocation: {
    building: String,
    room: String,
    floor: String,
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  detectionAttempt: {
    imageUrl: String,
    detectionResult: {
      facesDetected: Number,
      confidence: Number,
      boundingBoxes: [{
        x_min: Number,
        y_min: Number,
        x_max: Number,
        y_max: Number
      }],
      edenAIResponse: mongoose.Schema.Types.Mixed
    },
    timestamp: {
      type: Date,
      default: Date.now
    }
  },
  recognitionResult: {
    success: {
      type: Boolean,
      default: false
    },
    recognizedUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    faceId: String,
    confidence: Number,
    similarity: Number,
    processingTime: Number, // milliseconds
    edenAIResponse: mongoose.Schema.Types.Mixed
  },
  attendanceRecord: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Attendance'
  },
  workflow: {
    startTime: {
      type: Date,
      default: Date.now
    },
    endTime: Date,
    totalDuration: Number, // milliseconds
    steps: [{
      step: {
        type: String,
        enum: ['motion_detected', 'camera_activated', 'face_detected', 'recognition_started', 'recognition_completed', 'attendance_marked', 'session_completed']
      },
      timestamp: {
        type: Date,
        default: Date.now
      },
      duration: Number,
      success: Boolean,
      error: String
    }]
  },
  errors: [{
    step: String,
    error: String,
    timestamp: {
      type: Date,
      default: Date.now
    },
    resolved: {
      type: Boolean,
      default: false
    }
  }],
  metadata: {
    userAgent: String,
    ipAddress: String,
    deviceInfo: mongoose.Schema.Types.Mixed
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Indexes for performance
kioskSessionSchema.index({ sessionId: 1 });
kioskSessionSchema.index({ 'recognitionResult.recognizedUser': 1 });
kioskSessionSchema.index({ 'workflow.startTime': 1 });
kioskSessionSchema.index({ createdAt: 1 });

// Method to add workflow step
kioskSessionSchema.methods.addWorkflowStep = function(step, success = true, error = null) {
  const stepData = {
    step,
    timestamp: new Date(),
    success,
    error
  };
  
  // Calculate duration from previous step
  if (this.workflow.steps.length > 0) {
    const previousStep = this.workflow.steps[this.workflow.steps.length - 1];
    stepData.duration = Date.now() - previousStep.timestamp.getTime();
  }
  
  this.workflow.steps.push(stepData);
  return this.save();
};

// Method to complete session
kioskSessionSchema.methods.completeSession = function(success = true) {
  this.workflow.endTime = new Date();
  this.workflow.totalDuration = this.workflow.endTime.getTime() - this.workflow.startTime.getTime();
  
  this.addWorkflowStep('session_completed', success);
  return this.save();
};

module.exports = mongoose.model('KioskSession', kioskSessionSchema);