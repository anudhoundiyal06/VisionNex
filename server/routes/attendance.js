const express = require('express');
const Attendance = require('../models/Attendance');
const DailyTopic = require('../models/DailyTopic');
const User = require('../models/User');
const auth = require('../middleware/auth');
const { body, validationResult } = require('express-validator');

const router = express.Router();

// Mark attendance (manual by teacher)
router.post('/mark', auth, [
  body('students').isArray().withMessage('Students must be an array'),
  body('subject').notEmpty().withMessage('Subject is required'),
  body('course').notEmpty().withMessage('Course is required'),
  body('batch').notEmpty().withMessage('Batch is required'),
  body('division').notEmpty().withMessage('Division is required'),
  body('timeSlot.startTime').notEmpty().withMessage('Start time is required'),
  body('timeSlot.endTime').notEmpty().withMessage('End time is required'),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { students, subject, course, batch, division, timeSlot, date, notes } = req.body;
    const teacherId = req.user.userId;

    // Verify teacher authorization
    const teacher = await User.findById(teacherId);
    if (!teacher || teacher.role !== 'teacher') {
      return res.status(403).json({
        success: false,
        message: 'Only teachers can mark attendance'
      });
    }

    const attendanceDate = date ? new Date(date) : new Date();
    const attendanceRecords = [];

    // Process each student
    for (const studentData of students) {
      const { studentId, status } = studentData;

      // Verify student exists
      const student = await User.findById(studentId);
      if (!student || student.role !== 'student') {
        continue; // Skip invalid students
      }

      // Check if attendance already exists for this date
      const existingAttendance = await Attendance.findOne({
        student: studentId,
        teacher: teacherId,
        subject,
        date: {
          $gte: new Date(attendanceDate.setHours(0, 0, 0, 0)),
          $lt: new Date(attendanceDate.setHours(23, 59, 59, 999))
        }
      });

      if (existingAttendance) {
        // Update existing record
        existingAttendance.status = status;
        existingAttendance.markedAt = new Date();
        existingAttendance.notes = notes;
        await existingAttendance.save();
        attendanceRecords.push(existingAttendance);
      } else {
        // Create new record
        const attendanceRecord = new Attendance({
          student: studentId,
          teacher: teacherId,
          subject,
          course,
          batch,
          division,
          date: attendanceDate,
          timeSlot,
          status,
          markedBy: 'teacher',
          notes
        });
        await attendanceRecord.save();
        attendanceRecords.push(attendanceRecord);
      }
    }

    res.json({
      success: true,
      message: 'Attendance marked successfully',
      data: {
        recordsProcessed: attendanceRecords.length,
        date: attendanceDate
      }
    });

  } catch (error) {
    console.error('Mark attendance error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to mark attendance',
      error: error.message
    });
  }
});

// Add daily topic
router.post('/daily-topic', auth, [
  body('subject').notEmpty().withMessage('Subject is required'),
  body('course').notEmpty().withMessage('Course is required'),
  body('batch').notEmpty().withMessage('Batch is required'),
  body('division').notEmpty().withMessage('Division is required'),
  body('topic').notEmpty().withMessage('Topic is required'),
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { subject, course, batch, division, topic, description, objectives, resources, homework, syllabusProgress } = req.body;
    const teacherId = req.user.userId;

    // Verify teacher authorization
    const teacher = await User.findById(teacherId);
    if (!teacher || teacher.role !== 'teacher') {
      return res.status(403).json({
        success: false,
        message: 'Only teachers can add daily topics'
      });
    }

    const dailyTopic = new DailyTopic({
      teacher: teacherId,
      subject,
      course,
      batch,
      division,
      topic,
      description,
      objectives,
      resources,
      homework,
      syllabusProgress
    });

    await dailyTopic.save();

    res.status(201).json({
      success: true,
      message: 'Daily topic added successfully',
      data: dailyTopic
    });

  } catch (error) {
    console.error('Add daily topic error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to add daily topic',
      error: error.message
    });
  }
});

// Get attendance records
router.get('/records', auth, async (req, res) => {
  try {
    const { course, batch, division, subject, startDate, endDate, studentId } = req.query;
    const userId = req.user.userId;
    const userRole = req.user.role;

    // Build query based on user role and filters
    let query = {};

    if (userRole === 'student') {
      query.student = userId;
    } else if (userRole === 'teacher') {
      query.teacher = userId;
    }

    // Apply filters
    if (course) query.course = course;
    if (batch) query.batch = batch;
    if (division) query.division = division;
    if (subject) query.subject = subject;
    if (studentId && (userRole === 'admin' || userRole === 'teacher')) {
      query.student = studentId;
    }

    // Date range filter
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const attendanceRecords = await Attendance.find(query)
      .populate('student', 'name rollNumber email avatar')
      .populate('teacher', 'name department')
      .sort({ date: -1 });

    res.json({
      success: true,
      data: attendanceRecords
    });

  } catch (error) {
    console.error('Get attendance records error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch attendance records',
      error: error.message
    });
  }
});

// Get attendance statistics
router.get('/stats', auth, async (req, res) => {
  try {
    const { course, batch, division, startDate, endDate } = req.query;
    const userId = req.user.userId;
    const userRole = req.user.role;

    let matchQuery = {};

    // Role-based filtering
    if (userRole === 'student') {
      matchQuery.student = new mongoose.Types.ObjectId(userId);
    } else if (userRole === 'teacher') {
      matchQuery.teacher = new mongoose.Types.ObjectId(userId);
    }

    // Apply filters
    if (course) matchQuery.course = course;
    if (batch) matchQuery.batch = batch;
    if (division) matchQuery.division = division;

    // Date range
    if (startDate || endDate) {
      matchQuery.date = {};
      if (startDate) matchQuery.date.$gte = new Date(startDate);
      if (endDate) matchQuery.date.$lte = new Date(endDate);
    }

    // Aggregate attendance statistics
    const stats = await Attendance.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: null,
          totalClasses: { $sum: 1 },
          presentCount: {
            $sum: {
              $cond: [{ $in: ['$status', ['present', 'late']] }, 1, 0]
            }
          },
          absentCount: {
            $sum: {
              $cond: [{ $eq: ['$status', 'absent'] }, 1, 0]
            }
          },
          lateCount: {
            $sum: {
              $cond: [{ $eq: ['$status', 'late'] }, 1, 0]
            }
          }
        }
      }
    ]);

    const result = stats[0] || { totalClasses: 0, presentCount: 0, absentCount: 0, lateCount: 0 };
    const attendanceRate = result.totalClasses > 0 
      ? ((result.presentCount / result.totalClasses) * 100).toFixed(1)
      : 0;

    res.json({
      success: true,
      data: {
        ...result,
        attendanceRate: parseFloat(attendanceRate)
      }
    });

  } catch (error) {
    console.error('Get attendance stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch attendance statistics',
      error: error.message
    });
  }
});

// Get daily topics
router.get('/daily-topics', auth, async (req, res) => {
  try {
    const { course, batch, division, subject, startDate, endDate } = req.query;
    const userId = req.user.userId;
    const userRole = req.user.role;

    let query = {};

    if (userRole === 'teacher') {
      query.teacher = userId;
    }

    // Apply filters
    if (course) query.course = course;
    if (batch) query.batch = batch;
    if (division) query.division = division;
    if (subject) query.subject = subject;

    // Date range filter
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const dailyTopics = await DailyTopic.find(query)
      .populate('teacher', 'name department')
      .sort({ date: -1 });

    res.json({
      success: true,
      data: dailyTopics
    });

  } catch (error) {
    console.error('Get daily topics error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch daily topics',
      error: error.message
    });
  }
});

module.exports = router;