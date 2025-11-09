const express = require('express');
const mongoose = require('mongoose');
const Attendance = require('../models/Attendance');
const User = require('../models/User');
const DailyTopic = require('../models/DailyTopic');
const auth = require('../middleware/auth');

const router = express.Router();

// Get dashboard statistics
router.get('/dashboard-stats', auth, async (req, res) => {
  try {
    const userId = req.user.userId;
    const userRole = req.user.role;
    const { startDate, endDate } = req.query;

    // Date range setup
    const dateFilter = {};
    if (startDate) dateFilter.$gte = new Date(startDate);
    if (endDate) dateFilter.$lte = new Date(endDate);

    let stats = {};

    switch (userRole) {
      case 'admin':
        // Admin dashboard statistics
        const totalStudents = await User.countDocuments({ role: 'student', isActive: true });
        const totalTeachers = await User.countDocuments({ role: 'teacher', isActive: true });
        const totalEmployees = await User.countDocuments({ role: 'employee', isActive: true });

        // Attendance statistics
        const attendanceQuery = dateFilter.date ? { date: dateFilter } : {};
        const totalAttendanceRecords = await Attendance.countDocuments(attendanceQuery);
        const presentRecords = await Attendance.countDocuments({
          ...attendanceQuery,
          status: { $in: ['present', 'late'] }
        });

        const overallAttendanceRate = totalAttendanceRecords > 0 
          ? ((presentRecords / totalAttendanceRecords) * 100).toFixed(1)
          : 0;

        stats = {
          totalStudents,
          totalTeachers,
          totalEmployees,
          overallAttendanceRate: parseFloat(overallAttendanceRate),
          totalClasses: totalAttendanceRecords,
          activeSessions: Math.floor(Math.random() * 25) + 15 // Mock active sessions
        };
        break;

      case 'teacher':
        // Teacher dashboard statistics
        const teacherClasses = await Attendance.countDocuments({
          teacher: userId,
          ...(dateFilter.date && { date: dateFilter })
        });

        const teacherStudents = await User.countDocuments({
          role: 'student',
          isActive: true
        });

        const teacherPresentRecords = await Attendance.countDocuments({
          teacher: userId,
          status: { $in: ['present', 'late'] },
          ...(dateFilter.date && { date: dateFilter })
        });

        const teacherAttendanceRate = teacherClasses > 0 
          ? ((teacherPresentRecords / teacherClasses) * 100).toFixed(1)
          : 0;

        stats = {
          myStudents: teacherStudents,
          classesToday: Math.floor(Math.random() * 6) + 3,
          avgAttendance: parseFloat(teacherAttendanceRate),
          completedClasses: Math.floor(Math.random() * 5) + 2
        };
        break;

      case 'student':
        // Student dashboard statistics
        const studentAttendance = await Attendance.find({
          student: userId,
          ...(dateFilter.date && { date: dateFilter })
        });

        const totalStudentClasses = studentAttendance.length;
        const presentStudentClasses = studentAttendance.filter(
          record => ['present', 'late'].includes(record.status)
        ).length;

        const studentAttendanceRate = totalStudentClasses > 0 
          ? ((presentStudentClasses / totalStudentClasses) * 100).toFixed(1)
          : 0;

        stats = {
          attendanceRate: parseFloat(studentAttendanceRate),
          classesAttended: presentStudentClasses,
          totalClasses: totalStudentClasses,
          studyHours: Math.floor(Math.random() * 50) + 120 // Mock study hours
        };
        break;

      case 'employee':
        // Employee dashboard statistics
        const employeeAttendance = await Attendance.find({
          student: userId, // Employee attendance tracked similarly
          ...(dateFilter.date && { date: dateFilter })
        });

        const totalEmployeeDays = employeeAttendance.length;
        const presentEmployeeDays = employeeAttendance.filter(
          record => ['present', 'late'].includes(record.status)
        ).length;

        const employeeAttendanceRate = totalEmployeeDays > 0 
          ? ((presentEmployeeDays / totalEmployeeDays) * 100).toFixed(1)
          : 0;

        stats = {
          attendanceRate: parseFloat(employeeAttendanceRate),
          daysPresent: presentEmployeeDays,
          hoursWorked: Math.floor(Math.random() * 40) + 160,
          performance: 'Excellent'
        };
        break;
    }

    res.json({
      success: true,
      data: stats
    });

  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard statistics',
      error: error.message
    });
  }
});

// Get attendance trends
router.get('/attendance-trends', auth, async (req, res) => {
  try {
    const { course, batch, division, period = '7d' } = req.query;
    const userId = req.user.userId;
    const userRole = req.user.role;

    // Calculate date range based on period
    const endDate = new Date();
    const startDate = new Date();
    
    switch (period) {
      case '7d':
        startDate.setDate(endDate.getDate() - 7);
        break;
      case '30d':
        startDate.setDate(endDate.getDate() - 30);
        break;
      case '90d':
        startDate.setDate(endDate.getDate() - 90);
        break;
      default:
        startDate.setDate(endDate.getDate() - 7);
    }

    // Build query based on user role
    let matchQuery = {
      date: { $gte: startDate, $lte: endDate }
    };

    if (userRole === 'student') {
      matchQuery.student = new mongoose.Types.ObjectId(userId);
    } else if (userRole === 'teacher') {
      matchQuery.teacher = new mongoose.Types.ObjectId(userId);
    }

    if (course) matchQuery.course = course;
    if (batch) matchQuery.batch = batch;
    if (division) matchQuery.division = division;

    // Aggregate attendance by day
    const trends = await Attendance.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            month: { $month: '$date' },
            day: { $dayOfMonth: '$date' }
          },
          totalClasses: { $sum: 1 },
          presentCount: {
            $sum: {
              $cond: [{ $in: ['$status', ['present', 'late']] }, 1, 0]
            }
          }
        }
      },
      {
        $project: {
          date: {
            $dateFromParts: {
              year: '$_id.year',
              month: '$_id.month',
              day: '$_id.day'
            }
          },
          attendanceRate: {
            $multiply: [
              { $divide: ['$presentCount', '$totalClasses'] },
              100
            ]
          },
          totalClasses: 1,
          presentCount: 1
        }
      },
      { $sort: { date: 1 } }
    ]);

    res.json({
      success: true,
      data: trends
    });

  } catch (error) {
    console.error('Get attendance trends error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch attendance trends',
      error: error.message
    });
  }
});

// Get enrollment distribution
router.get('/enrollment-distribution', auth, async (req, res) => {
  try {
    // Check admin authorization
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Admin access required'
      });
    }

    const distribution = await User.aggregate([
      { $match: { role: 'student', isActive: true } },
      {
        $group: {
          _id: '$course',
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          name: '$_id',
          value: '$count',
          _id: 0
        }
      },
      { $sort: { value: -1 } }
    ]);

    // Add colors for chart
    const colors = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EF4444'];
    const distributionWithColors = distribution.map((item, index) => ({
      ...item,
      color: colors[index % colors.length]
    }));

    res.json({
      success: true,
      data: distributionWithColors
    });

  } catch (error) {
    console.error('Get enrollment distribution error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch enrollment distribution',
      error: error.message
    });
  }
});

// Get recent activity
router.get('/recent-activity', auth, async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    const userId = req.user.userId;
    const userRole = req.user.role;

    let activities = [];

    // Get recent attendance records
    let attendanceQuery = {};
    if (userRole === 'student') {
      attendanceQuery.student = userId;
    } else if (userRole === 'teacher') {
      attendanceQuery.teacher = userId;
    }

    const recentAttendance = await Attendance.find(attendanceQuery)
      .populate('student', 'name course batch division')
      .populate('teacher', 'name department')
      .sort({ markedAt: -1 })
      .limit(limit);

    activities = recentAttendance.map(record => ({
      id: record._id,
      type: 'attendance',
      action: `Attendance marked as ${record.status}`,
      details: `${record.subject} - ${record.course} ${record.batch}-${record.division}`,
      timestamp: record.markedAt,
      user: record.student?.name || 'Unknown Student'
    }));

    // Get recent user registrations (admin only)
    if (userRole === 'admin') {
      const recentUsers = await User.find({ isActive: true })
        .sort({ createdAt: -1 })
        .limit(5)
        .select('name role course batch division createdAt');

      const userActivities = recentUsers.map(user => ({
        id: user._id,
        type: 'user',
        action: `New ${user.role} registered`,
        details: user.role === 'student' 
          ? `${user.course} ${user.batch}-${user.division}`
          : user.department || 'Staff',
        timestamp: user.createdAt,
        user: user.name
      }));

      activities = [...activities, ...userActivities];
    }

    // Sort by timestamp and limit
    activities.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    activities = activities.slice(0, limit);

    res.json({
      success: true,
      data: activities
    });

  } catch (error) {
    console.error('Get recent activity error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch recent activity',
      error: error.message
    });
  }
});

module.exports = router;