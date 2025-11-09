const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs').promises;
const User = require('../models/User');
const Attendance = require('../models/Attendance');
const auth = require('../middleware/auth');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    const uploadDir = 'uploads/faces';
    try {
      await fs.mkdir(uploadDir, { recursive: true });
      cb(null, uploadDir);
    } catch (error) {
      cb(error);
    }
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, `face-${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024 // 5MB
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Mock face recognition function (replace with actual AI service)
const mockFaceRecognition = async (imageBuffer) => {
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Mock face encoding (in real implementation, this would be from AI service)
  const mockEncoding = Array.from({ length: 128 }, () => Math.random());
  
  return {
    success: true,
    encoding: mockEncoding,
    confidence: Math.floor(Math.random() * 20) + 80, // 80-100%
    boundingBox: {
      x: Math.floor(Math.random() * 100) + 50,
      y: Math.floor(Math.random() * 100) + 50,
      width: Math.floor(Math.random() * 200) + 150,
      height: Math.floor(Math.random() * 200) + 150
    }
  };
};

// Compare face encodings (cosine similarity)
const compareFaceEncodings = (encoding1, encoding2, threshold = 0.6) => {
  if (!encoding1 || !encoding2 || encoding1.length !== encoding2.length) {
    return { isMatch: false, similarity: 0 };
  }

  // Calculate cosine similarity
  let dotProduct = 0;
  let norm1 = 0;
  let norm2 = 0;

  for (let i = 0; i < encoding1.length; i++) {
    dotProduct += encoding1[i] * encoding2[i];
    norm1 += encoding1[i] * encoding1[i];
    norm2 += encoding2[i] * encoding2[i];
  }

  const similarity = dotProduct / (Math.sqrt(norm1) * Math.sqrt(norm2));
  const isMatch = similarity > threshold;

  return { isMatch, similarity: Math.max(0, similarity) };
};

// Register face for user
router.post('/register-face', auth, upload.single('faceImage'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Face image is required'
      });
    }

    const userId = req.user.userId;
    const imageBuffer = await fs.readFile(req.file.path);

    // Process face recognition
    const recognitionResult = await mockFaceRecognition(imageBuffer);

    if (!recognitionResult.success) {
      return res.status(400).json({
        success: false,
        message: 'Face not detected in image'
      });
    }

    // Update user with face encoding
    const user = await User.findById(userId);
    user.faceEncoding = recognitionResult.encoding;
    user.faceImages.push({
      url: `/uploads/faces/${req.file.filename}`,
      uploadDate: new Date()
    });
    await user.save();

    res.json({
      success: true,
      message: 'Face registered successfully',
      data: {
        confidence: recognitionResult.confidence,
        imageUrl: `/uploads/faces/${req.file.filename}`
      }
    });

  } catch (error) {
    console.error('Face registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Face registration failed',
      error: error.message
    });
  }
});

// Recognize face and mark attendance
router.post('/recognize', upload.single('faceImage'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Face image is required'
      });
    }

    const { subject, course, batch, division, timeSlot } = req.body;
    const imageBuffer = await fs.readFile(req.file.path);

    // Process face recognition
    const recognitionResult = await mockFaceRecognition(imageBuffer);

    if (!recognitionResult.success) {
      return res.status(400).json({
        success: false,
        message: 'Face not detected in image'
      });
    }

    // Find matching user by comparing face encodings
    const users = await User.find({ 
      role: 'student',
      faceEncoding: { $exists: true, $ne: [] }
    });

    let bestMatch = null;
    let highestSimilarity = 0;

    for (const user of users) {
      const comparison = compareFaceEncodings(recognitionResult.encoding, user.faceEncoding);
      if (comparison.isMatch && comparison.similarity > highestSimilarity) {
        bestMatch = user;
        highestSimilarity = comparison.similarity;
      }
    }

    if (!bestMatch) {
      return res.status(404).json({
        success: false,
        message: 'Face not recognized',
        data: {
          confidence: recognitionResult.confidence,
          imageUrl: `/uploads/faces/${req.file.filename}`
        }
      });
    }

    // Mark attendance automatically
    const attendanceDate = new Date();
    const existingAttendance = await Attendance.findOne({
      student: bestMatch._id,
      subject,
      date: {
        $gte: new Date(attendanceDate.setHours(0, 0, 0, 0)),
        $lt: new Date(attendanceDate.setHours(23, 59, 59, 999))
      }
    });

    let attendanceRecord;
    if (existingAttendance) {
      existingAttendance.status = 'present';
      existingAttendance.markedBy = 'ai';
      existingAttendance.markedAt = new Date();
      existingAttendance.recognitionData = {
        confidence: Math.floor(highestSimilarity * 100),
        processingTime: 2000,
        imageUrl: `/uploads/faces/${req.file.filename}`,
        algorithm: 'mock-face-recognition-v1'
      };
      attendanceRecord = await existingAttendance.save();
    } else {
      attendanceRecord = new Attendance({
        student: bestMatch._id,
        subject,
        course,
        batch,
        division,
        date: attendanceDate,
        timeSlot,
        status: 'present',
        markedBy: 'ai',
        recognitionData: {
          confidence: Math.floor(highestSimilarity * 100),
          processingTime: 2000,
          imageUrl: `/uploads/faces/${req.file.filename}`,
          algorithm: 'mock-face-recognition-v1'
        }
      });
      await attendanceRecord.save();
    }

    res.json({
      success: true,
      message: 'Face recognized and attendance marked',
      data: {
        user: {
          id: bestMatch._id,
          name: bestMatch.name,
          rollNumber: bestMatch.rollNumber,
          course: bestMatch.course,
          batch: bestMatch.batch,
          division: bestMatch.division,
          avatar: bestMatch.avatar
        },
        confidence: Math.floor(highestSimilarity * 100),
        attendanceRecord
      }
    });

  } catch (error) {
    console.error('Face recognition error:', error);
    res.status(500).json({
      success: false,
      message: 'Face recognition failed',
      error: error.message
    });
  }
});

// Get face recognition status
router.get('/status/:userId', auth, async (req, res) => {
  try {
    const { userId } = req.params;
    
    // Check authorization
    if (req.user.userId !== userId && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized access'
      });
    }

    const user = await User.findById(userId).select('faceEncoding faceImages');
    
    res.json({
      success: true,
      data: {
        hasFaceData: user.faceEncoding && user.faceEncoding.length > 0,
        imageCount: user.faceImages.length,
        lastUpdate: user.faceImages.length > 0 
          ? user.faceImages[user.faceImages.length - 1].uploadDate 
          : null
      }
    });

  } catch (error) {
    console.error('Get face recognition status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get face recognition status',
      error: error.message
    });
  }
});

module.exports = router;