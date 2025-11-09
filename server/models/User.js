const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters']
  },
  role: {
    type: String,
    enum: ['admin', 'teacher', 'student', 'employee'],
    required: [true, 'Role is required']
  },
  avatar: {
    type: String,
    default: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150'
  },
  
  // Student-specific fields
  course: {
    type: String,
    required: function() { return this.role === 'student'; }
  },
  batch: {
    type: String,
    required: function() { return this.role === 'student'; }
  },
  division: {
    type: String,
    required: function() { return this.role === 'student'; }
  },
  rollNumber: {
    type: String,
    unique: true,
    sparse: true,
    required: function() { return this.role === 'student'; }
  },
  
  // Teacher/Employee-specific fields
  department: {
    type: String,
    required: function() { return this.role === 'teacher' || this.role === 'employee'; }
  },
  subjects: [{
    type: String
  }],
  experience: {
    type: Number,
    min: 0
  },
  
  // Face recognition data
  faceEncoding: {
    type: [Number], // Array of face encoding values
    default: []
  },
  faceImages: [{
    url: String,
    uploadDate: { type: Date, default: Date.now }
  }],
  
  // Status and metadata
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: {
    type: Date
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

// Pre-save middleware to hash password
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(parseInt(process.env.BCRYPT_ROUNDS) || 12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Method to generate roll number for students
userSchema.methods.generateRollNumber = function() {
  if (this.role === 'student' && this.course && this.batch && this.division) {
    const timestamp = Date.now().toString().slice(-3);
    return `${this.course}-${this.batch}-${this.division}-${timestamp}`;
  }
  return null;
};

// Update timestamp on save
userSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

module.exports = mongoose.model('User', userSchema);