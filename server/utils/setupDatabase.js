const mongoose = require('mongoose');
const User = require('../models/User');
const FaceRegistration = require('../models/FaceRegistration');
const Attendance = require('../models/Attendance');
const KioskSession = require('../models/KioskSession');
const DailyTopic = require('../models/DailyTopic');
require('dotenv').config();

const setupDatabase = async () => {
  try {
    console.log('🚀 Setting up VisionNex database with EdenAI integration...');

    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/visionnex_attendance');
    console.log('✅ Connected to MongoDB');

    // Clear existing data (for fresh setup)
    console.log('🗑️ Clearing existing data...');
    await User.deleteMany({});
    await FaceRegistration.deleteMany({});
    await Attendance.deleteMany({});
    await KioskSession.deleteMany({});
    await DailyTopic.deleteMany({});

    // Create demo users
    console.log('👥 Creating demo users...');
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
      // Teacher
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
      // Students for BCA Division A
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
        name: 'Anamika',
        email: 'anamika@student.edu',
        password: 'demo123',
        role: 'student',
        course: 'BCA',
        batch: '26',
        division: 'A',
        avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150'
      },
      {
        name: 'Muskan',
        email: 'muskan@student.edu',
        password: 'demo123',
        role: 'student',
        course: 'BCA',
        batch: '26',
        division: 'A',
        avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150'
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
        user.rollNumber = `${user.course}-${user.batch}-${user.division}-${String(createdUsers.filter(u => u.role === 'student').length + 1).padStart(3, '0')}`;
      }
      await user.save();
      createdUsers.push(user);
      console.log(`✅ Created ${user.role}: ${user.name} (${user.email})`);
    }

    // Create face registrations for students
    console.log('👁️ Creating face registrations...');
    const students = createdUsers.filter(u => u.role === 'student');
    
    for (const student of students) {
      const faceRegistration = new FaceRegistration({
        user: student._id,
        faceId: `edenai_face_${student._id}_${Date.now()}`,
        faceEncoding: [], // EdenAI doesn't provide raw encodings
        registrationImages: [{
          imageUrl: `/uploads/demo-faces/${student.name.toLowerCase().replace(' ', '-')}.jpg`,
          edenAIResponse: {
            amazon: {
              items: [{
                faces: [{
                  confidence: Math.random() * 0.1 + 0.9, // 90-100% confidence
                  face_id: `edenai_face_${student._id}_${Date.now()}`,
                  bounding_box: {
                    x_min: 100,
                    y_min: 80,
                    x_max: 300,
                    y_max: 280
                  }
                }]
              }]
            }
          },
          confidence: Math.floor(Math.random() * 10) + 90 // 90-100%
        }],
        qualityMetrics: {
          averageConfidence: Math.floor(Math.random() * 10) + 90,
          imageCount: 1
        }
      });
      await faceRegistration.save();
      console.log(`👁️ Face registered for ${student.name}`);
    }

    // Create sample attendance records
    console.log('📊 Creating sample attendance records...');
    const teacher = createdUsers.find(u => u.role === 'teacher');
    const subjects = ['Data Structures', 'Algorithms', 'Web Development'];

    for (let i = 0; i < 30; i++) { // 30 days of data
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      // Skip weekends
      if (date.getDay() === 0 || date.getDay() === 6) continue;

      for (const subject of subjects) {
        for (const student of students) {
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
            status: Math.random() > 0.2 ? 'present' : 'absent', // 80% attendance rate
            markedBy: Math.random() > 0.5 ? 'kiosk' : 'teacher',
            recognitionData: Math.random() > 0.5 ? {
              confidence: Math.floor(Math.random() * 20) + 80,
              processingTime: Math.floor(Math.random() * 1000) + 500,
              algorithm: 'EdenAI-v2',
              sessionId: `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
            } : undefined
          });
          await attendance.save();
        }
      }
    }
    console.log('✅ Created 30 days of attendance records');

    // Create sample kiosk sessions
    console.log('🖥️ Creating sample kiosk sessions...');
    for (let i = 0; i < 50; i++) {
      const session = new KioskSession({
        sessionId: `kiosk_${Date.now()}_${i}`,
        kioskLocation: {
          building: 'Main Building',
          room: 'Entrance Hall',
          floor: 'Ground Floor',
          coordinates: {
            latitude: 40.7128,
            longitude: -74.0060
          }
        },
        detectionAttempt: {
          imageUrl: `/uploads/kiosk-captures/session-${i}.jpg`,
          detectionResult: {
            facesDetected: 1,
            confidence: Math.random() * 0.2 + 0.8, // 80-100%
            boundingBoxes: [{
              x_min: 100,
              y_min: 80,
              x_max: 300,
              y_max: 280
            }],
            edenAIResponse: { mock: true }
          }
        },
        recognitionResult: {
          success: Math.random() > 0.1, // 90% success rate
          recognizedUser: students[Math.floor(Math.random() * students.length)]._id,
          faceId: `edenai_face_${Date.now()}_${i}`,
          confidence: Math.floor(Math.random() * 20) + 80,
          similarity: Math.random() * 0.2 + 0.8,
          processingTime: Math.floor(Math.random() * 1000) + 500,
          edenAIResponse: { mock: true }
        },
        workflow: {
          startTime: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000), // Random time in last 7 days
          steps: [
            { step: 'motion_detected', timestamp: new Date(), success: true },
            { step: 'camera_activated', timestamp: new Date(), success: true },
            { step: 'face_detected', timestamp: new Date(), success: true },
            { step: 'recognition_started', timestamp: new Date(), success: true },
            { step: 'recognition_completed', timestamp: new Date(), success: true },
            { step: 'attendance_marked', timestamp: new Date(), success: true },
            { step: 'session_completed', timestamp: new Date(), success: true }
          ]
        }
      });
      await session.save();
    }
    console.log('✅ Created 50 sample kiosk sessions');

    // Create sample daily topics
    console.log('📚 Creating sample daily topics...');
    const topics = [
      {
        subject: 'Data Structures',
        topic: 'Introduction to Arrays',
        description: 'Basic array operations, memory allocation, and time complexity analysis',
        objectives: ['Understand array structure', 'Implement basic operations', 'Analyze time complexity'],
        syllabusProgress: { percentage: 15, unit: 'Unit 1', chapter: 'Chapter 1' }
      },
      {
        subject: 'Algorithms',
        topic: 'Sorting Algorithms',
        description: 'Bubble sort, selection sort, and insertion sort with complexity analysis',
        objectives: ['Implement sorting algorithms', 'Compare time complexities', 'Optimize performance'],
        syllabusProgress: { percentage: 25, unit: 'Unit 2', chapter: 'Chapter 3' }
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

    // Display setup summary
    console.log('\n📋 Database Setup Complete!');
    console.log('='.repeat(50));
    console.log('📊 Collections Created:');
    console.log(`   • Users: ${createdUsers.length} records`);
    console.log(`   • Face Registrations: ${students.length} records`);
    console.log(`   • Attendance Records: ~${students.length * subjects.length * 20} records`);
    console.log(`   • Kiosk Sessions: 50 records`);
    console.log(`   • Daily Topics: ${topics.length} records`);
    
    console.log('\n🔑 Demo Accounts:');
    console.log('   Admin: admin@visionnex.com / demo123');
    console.log('   Teacher: teacher@visionnex.com / demo123');
    console.log('   Student: student@visionnex.com / demo123');
    console.log('   Student: anamika@student.edu / demo123');
    console.log('   Student: muskan@student.edu / demo123');
    console.log('   Employee: employee@visionnex.com / demo123');
    
    console.log('\n🤖 EdenAI Integration:');
    console.log('   • Face Detection: Configured');
    console.log('   • Face Recognition: Configured');
    console.log('   • Face Comparison: Configured');
    console.log('   • Kiosk Workflow: Implemented');
    
    console.log('\n🎯 Next Steps:');
    console.log('   1. Set EDENAI_API_KEY in .env file');
    console.log('   2. Test kiosk at /kiosk');
    console.log('   3. Register faces for users');
    console.log('   4. Monitor database at /dashboard/admin');

    process.exit(0);

  } catch (error) {
    console.error('❌ Database setup failed:', error);
    process.exit(1);
  }
};

// Run setup if this file is executed directly
if (require.main === module) {
  setupDatabase();
}

module.exports = setupDatabase;