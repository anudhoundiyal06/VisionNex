const mongoose = require('mongoose');
const User = require('../models/User');
const Attendance = require('../models/Attendance');
const DailyTopic = require('../models/DailyTopic');
require('dotenv').config();

const seedSampleData = async () => {
  try {
    console.log('🌱 Starting sample data seeding for Anamika and Muskan...');

    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/visionnex_attendance');
    console.log('✅ Connected to MongoDB');

    // Create sample students: Anamika and Muskan in BCA Division 1
    const sampleStudents = [
      {
        name: 'Anamika',
        email: 'anamika@student.edu',
        password: 'demo123',
        role: 'student',
        course: 'BCA',
        batch: '26',
        division: '1',
        avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150'
      },
      {
        name: 'Muskan',
        email: 'muskan@student.edu',
        password: 'demo123',
        role: 'student',
        course: 'BCA',
        batch: '26',
        division: '1',
        avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150'
      }
    ];

    // Create sample teacher for BCA Division 1
    const sampleTeacher = {
      name: 'Prof. Rajesh Kumar',
      email: 'rajesh.kumar@visionnex.edu',
      password: 'demo123',
      role: 'teacher',
      department: 'Computer Science',
      subjects: ['Data Structures', 'Programming Fundamentals', 'Web Development'],
      experience: 10,
      avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150'
    };

    // Check if students already exist
    const existingAnamika = await User.findOne({ email: 'anamika@student.edu' });
    const existingMuskan = await User.findOne({ email: 'muskan@student.edu' });
    const existingTeacher = await User.findOne({ email: 'rajesh.kumar@visionnex.edu' });

    const createdUsers = [];

    // Create Anamika if doesn't exist
    if (!existingAnamika) {
      const anamika = new User(sampleStudents[0]);
      anamika.rollNumber = 'BCA-26-1-001';
      await anamika.save();
      createdUsers.push(anamika);
      console.log('✅ Created student: Anamika (BCA-26-1-001)');
    } else {
      createdUsers.push(existingAnamika);
      console.log('ℹ️ Student Anamika already exists');
    }

    // Create Muskan if doesn't exist
    if (!existingMuskan) {
      const muskan = new User(sampleStudents[1]);
      muskan.rollNumber = 'BCA-26-1-002';
      await muskan.save();
      createdUsers.push(muskan);
      console.log('✅ Created student: Muskan (BCA-26-1-002)');
    } else {
      createdUsers.push(existingMuskan);
      console.log('ℹ️ Student Muskan already exists');
    }

    // Create teacher if doesn't exist
    if (!existingTeacher) {
      const teacher = new User(sampleTeacher);
      await teacher.save();
      createdUsers.push(teacher);
      console.log('✅ Created teacher: Prof. Rajesh Kumar');
    } else {
      createdUsers.push(existingTeacher);
      console.log('ℹ️ Teacher Prof. Rajesh Kumar already exists');
    }

    // Create sample attendance records for the past 30 days
    const teacher = createdUsers.find(u => u.role === 'teacher');
    const students = createdUsers.filter(u => u.role === 'student');

    if (teacher && students.length > 0) {
      const subjects = ['Data Structures', 'Programming Fundamentals', 'Web Development'];
      const attendanceStatuses = ['present', 'present', 'present', 'present', 'absent', 'late']; // 67% present, 17% absent, 16% late

      console.log('📊 Creating sample attendance records...');

      for (let i = 0; i < 30; i++) { // 30 days of data
        const date = new Date();
        date.setDate(date.getDate() - i);
        
        // Skip weekends
        if (date.getDay() === 0 || date.getDay() === 6) continue;

        for (const subject of subjects) {
          for (const student of students) {
            // Check if attendance record already exists
            const existingRecord = await Attendance.findOne({
              student: student._id,
              teacher: teacher._id,
              subject,
              date: {
                $gte: new Date(date.setHours(0, 0, 0, 0)),
                $lt: new Date(date.setHours(23, 59, 59, 999))
              }
            });

            if (!existingRecord) {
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
                status: attendanceStatuses[Math.floor(Math.random() * attendanceStatuses.length)],
                markedBy: Math.random() > 0.3 ? 'teacher' : 'ai', // 70% teacher, 30% AI
                recognitionData: Math.random() > 0.3 ? undefined : {
                  confidence: Math.floor(Math.random() * 20) + 80,
                  processingTime: Math.floor(Math.random() * 1000) + 500,
                  algorithm: 'mock-face-recognition-v1'
                }
              });
              await attendance.save();
            }
          }
        }
      }
      console.log('✅ Created sample attendance records for 30 days');

      // Create sample daily topics
      const sampleTopics = [
        {
          subject: 'Data Structures',
          topic: 'Introduction to Arrays',
          description: 'Basic array operations, memory allocation, and time complexity analysis',
          objectives: ['Understand array structure', 'Implement basic operations', 'Analyze time complexity'],
          syllabusProgress: { percentage: 15, unit: 'Unit 1', chapter: 'Chapter 1' }
        },
        {
          subject: 'Programming Fundamentals',
          topic: 'Object-Oriented Programming Concepts',
          description: 'Classes, objects, inheritance, and polymorphism in programming',
          objectives: ['Define classes and objects', 'Implement inheritance', 'Apply polymorphism'],
          syllabusProgress: { percentage: 25, unit: 'Unit 2', chapter: 'Chapter 3' }
        },
        {
          subject: 'Web Development',
          topic: 'HTML5 Semantic Elements',
          description: 'Modern HTML5 elements for better document structure and accessibility',
          objectives: ['Use semantic HTML elements', 'Improve accessibility', 'Structure web documents'],
          syllabusProgress: { percentage: 20, unit: 'Unit 1', chapter: 'Chapter 2' }
        }
      ];

      for (const topicData of sampleTopics) {
        const existingTopic = await DailyTopic.findOne({
          teacher: teacher._id,
          subject: topicData.subject,
          course: 'BCA',
          batch: '26',
          division: '1'
        });

        if (!existingTopic) {
          const dailyTopic = new DailyTopic({
            teacher: teacher._id,
            course: 'BCA',
            batch: '26',
            division: '1',
            date: new Date(),
            ...topicData
          });
          await dailyTopic.save();
        }
      }
      console.log('✅ Created sample daily topics');
    }

    // Display summary
    console.log('\n📋 Sample Data Summary:');
    console.log('👥 Students Created:');
    console.log('   1. Anamika (BCA-26-1-001) - anamika@student.edu');
    console.log('   2. Muskan (BCA-26-1-002) - muskan@student.edu');
    console.log('👨‍🏫 Teacher Created:');
    console.log('   1. Prof. Rajesh Kumar - rajesh.kumar@visionnex.edu');
    console.log('📚 Course: BCA Batch 26 Division 1');
    console.log('📊 Attendance records: 30 days of sample data');
    console.log('📖 Daily topics: 3 sample topics created');
    console.log('\n🔑 Login Credentials:');
    console.log('   Students: anamika@student.edu / demo123');
    console.log('   Students: muskan@student.edu / demo123');
    console.log('   Teacher: rajesh.kumar@visionnex.edu / demo123');

    console.log('\n🎉 Sample data seeding completed successfully!');
    process.exit(0);

  } catch (error) {
    console.error('❌ Sample data seeding failed:', error);
    process.exit(1);
  }
};

// Run seeding if this file is executed directly
if (require.main === module) {
  seedSampleData();
}

module.exports = seedSampleData;