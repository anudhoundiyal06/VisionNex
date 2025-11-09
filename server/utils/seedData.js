const mongoose = require('mongoose');
const User = require('../models/User');
const Attendance = require('../models/Attendance');
const DailyTopic = require('../models/DailyTopic');
require('dotenv').config();

const seedData = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/visionnex_attendance');
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Attendance.deleteMany({});
    await DailyTopic.deleteMany({});
    console.log('🗑️ Cleared existing data');

    // Create demo users
    const users = [
      // Admin
      {
        name: 'Dr. Sarah Wilson',
        email: 'admin@visionnex.com',
        password: 'demo123',
        role: 'admin',
        department: 'Administration',
        avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150'
      },
      // Teachers
      {
        name: 'Prof. Michael Chen',
        email: 'teacher@visionnex.com',
        password: 'demo123',
        role: 'teacher',
        department: 'Computer Science',
        subjects: ['Data Structures', 'Algorithms', 'Web Development'],
        experience: 8,
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150'
      },
      {
        name: 'Dr. Priya Patel',
        email: 'priya.patel@visionnex.com',
        password: 'demo123',
        role: 'teacher',
        department: 'Mathematics',
        subjects: ['Calculus', 'Statistics', 'Linear Algebra'],
        experience: 12,
        avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150'
      },
      // Students
      {
        name: 'Alex Johnson',
        email: 'student@visionnex.com',
        password: 'demo123',
        role: 'student',
        course: 'BCA',
        batch: '26',
        division: 'A',
        avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150'
      },
      {
        name: 'Emma Davis',
        email: 'emma.davis@student.edu',
        password: 'demo123',
        role: 'student',
        course: 'BCA',
        batch: '26',
        division: 'A',
        avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150'
      },
      {
        name: 'James Wilson',
        email: 'james.wilson@student.edu',
        password: 'demo123',
        role: 'student',
        course: 'BTech',
        batch: '25',
        division: 'B',
        avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150'
      },
      // Employee
      {
        name: 'Emma Davis',
        email: 'employee@visionnex.com',
        password: 'demo123',
        role: 'employee',
        department: 'Operations',
        avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150'
      }
    ];

    const createdUsers = [];
    for (const userData of users) {
      const user = new User(userData);
      if (user.role === 'student') {
        user.rollNumber = user.generateRollNumber();
      }
      await user.save();
      createdUsers.push(user);
      console.log(`✅ Created ${user.role}: ${user.name}`);
    }

    // Create sample attendance records
    const teacher = createdUsers.find(u => u.role === 'teacher');
    const students = createdUsers.filter(u => u.role === 'student');

    if (teacher && students.length > 0) {
      const subjects = ['Data Structures', 'Mathematics', 'Web Development'];
      const statuses = ['present', 'present', 'present', 'absent', 'late']; // 60% present, 20% absent, 20% late

      for (let i = 0; i < 30; i++) { // 30 days of data
        const date = new Date();
        date.setDate(date.getDate() - i);

        for (const subject of subjects) {
          for (const student of students.slice(0, 3)) { // First 3 students
            const attendance = new Attendance({
              student: student._id,
              teacher: teacher._id,
              subject,
              course: student.course,
              batch: student.batch,
              division: student.division,
              date,
              timeSlot: {
                startTime: '09:00',
                endTime: '10:30'
              },
              status: statuses[Math.floor(Math.random() * statuses.length)],
              markedBy: Math.random() > 0.7 ? 'ai' : 'teacher'
            });
            await attendance.save();
          }
        }
      }
      console.log('✅ Created sample attendance records');
    }

    // Create sample daily topics
    if (teacher) {
      const topics = [
        {
          subject: 'Data Structures',
          topic: 'Introduction to Arrays',
          description: 'Basic array operations and memory allocation',
          objectives: ['Understand array structure', 'Implement basic operations'],
          syllabusProgress: { percentage: 15, unit: 'Unit 1', chapter: 'Chapter 1' }
        },
        {
          subject: 'Data Structures',
          topic: 'Linked Lists Implementation',
          description: 'Single and double linked lists with practical examples',
          objectives: ['Implement linked lists', 'Compare with arrays'],
          syllabusProgress: { percentage: 25, unit: 'Unit 1', chapter: 'Chapter 2' }
        }
      ];

      for (const topicData of topics) {
        const dailyTopic = new DailyTopic({
          teacher: teacher._id,
          course: 'BCA',
          batch: '26',
          division: 'A',
          date: new Date(),
          ...topicData
        });
        await dailyTopic.save();
      }
      console.log('✅ Created sample daily topics');
    }

    console.log('🎉 Database seeding completed successfully!');
    process.exit(0);

  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

// Run seeding if this file is executed directly
if (require.main === module) {
  seedData();
}

module.exports = seedData;