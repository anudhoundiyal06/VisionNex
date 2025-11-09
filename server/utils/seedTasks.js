const mongoose = require('mongoose');
const Task = require('../models/Task');
require('dotenv').config();

const sampleTasks = [
    {
        title: 'Complete Project Documentation',
        description: 'Write comprehensive documentation for the new task management system including API endpoints, user guide, and deployment instructions.',
        status: 'in-progress',
        priority: 'high',
        category: 'Work',
        dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000) // 2 days from now
    },
    {
        title: 'Review Code Changes',
        description: 'Review pull requests from team members and provide feedback on the new features and bug fixes.',
        status: 'pending',
        priority: 'medium',
        category: 'Work',
        dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000) // 1 day from now
    },
    {
        title: 'Grocery Shopping',
        description: 'Buy groceries for the week including vegetables, fruits, dairy products, and household essentials.',
        status: 'pending',
        priority: 'low',
        category: 'Personal',
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) // 3 days from now
    },
    {
        title: 'Prepare Presentation',
        description: 'Create slides for the quarterly business review meeting covering project progress, metrics, and future roadmap.',
        status: 'pending',
        priority: 'high',
        category: 'Work',
        dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000) // 5 days from now
    },
    {
        title: 'Learn React Hooks',
        description: 'Complete the advanced React hooks tutorial and build a small project to practice useState, useEffect, and custom hooks.',
        status: 'in-progress',
        priority: 'medium',
        category: 'Learning',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 1 week from now
    },
    {
        title: 'Database Backup',
        description: 'Perform weekly database backup and verify data integrity. Update backup procedures documentation.',
        status: 'completed',
        priority: 'high',
        category: 'Maintenance',
        dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) // 1 day ago (completed)
    },
    {
        title: 'Team Meeting Preparation',
        description: 'Prepare agenda for weekly team standup meeting. Review sprint progress and identify blockers.',
        status: 'pending',
        priority: 'medium',
        category: 'Work',
        dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000) // Tomorrow
    },
    {
        title: 'Update Portfolio Website',
        description: 'Add recent projects to portfolio website and update skills section with new technologies learned.',
        status: 'pending',
        priority: 'low',
        category: 'Personal',
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) // 2 weeks from now
    }
];

const seedDatabase = async () => {
    try {
        console.log('🌱 Starting database seeding...');

        // Connect to database
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/taskmanager');
        console.log('✅ Connected to MongoDB');

        // Clear existing tasks
        await Task.deleteMany({});
        console.log('🗑️ Cleared existing tasks');

        // Insert sample tasks
        const createdTasks = await Task.insertMany(sampleTasks);
        console.log(`✅ Created ${createdTasks.length} sample tasks`);

        // Display created tasks
        createdTasks.forEach(task => {
            console.log(`📝 ${task.title} (${task.status}) - Due: ${task.dueDate.toDateString()}`);
        });

        console.log('🎉 Database seeding completed successfully!');
        process.exit(0);

    } catch (error) {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    }
};

// Run seeding if this file is executed directly
if (require.main === module) {
    seedDatabase();
}

module.exports = seedDatabase;