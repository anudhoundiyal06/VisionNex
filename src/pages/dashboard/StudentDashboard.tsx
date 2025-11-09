import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, BookOpen, TrendingUp, Clock, User, BarChart3, Settings, FileText } from 'lucide-react';
import StatsCard from '../../components/dashboard/StatsCard';
import AttendanceChart from '../../components/charts/AttendanceChart';
import StudentProfile from '../../components/student/StudentProfile';
import LectureRepository from '../../components/student/LectureRepository';
import PersonalTimetable from '../../components/student/PersonalTimetable';

const StudentDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    {
      title: 'Attendance Rate',
      value: '94.2%',
      change: '+2.1%',
      changeType: 'positive' as const,
      icon: TrendingUp
    },
    {
      title: 'Classes Attended',
      value: '124',
      change: '+3 this week',
      changeType: 'positive' as const,
      icon: BookOpen
    },
    {
      title: 'Total Classes',
      value: '132',
      change: '8 remaining',
      changeType: 'neutral' as const,
      icon: Calendar
    },
    {
      title: 'Study Hours',
      value: '156',
      change: '+12 this week',
      changeType: 'positive' as const,
      icon: Clock
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'timetable', label: 'Timetable', icon: Calendar },
    { id: 'lectures', label: 'Lectures', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return <StudentProfile />;
      case 'timetable':
        return <PersonalTimetable />;
      case 'lectures':
        return <LectureRepository />;
      case 'settings':
        return <StudentSettings />;
      default:
        return <OverviewContent stats={stats} />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Welcome back, Alex
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          BCA Batch 26, Division A • Here's your academic progress overview.
        </p>
      </motion.div>

      {/* Navigation Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden"
      >
        <div className="flex border-b border-gray-200 dark:border-gray-700">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors ${
                activeTab === tab.id
                  ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400'
                  : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <tab.icon className="h-5 w-5" />
              <span>{tab.label}</span>
            </button>
            ))}
          </div>

        <div className="p-6">
          {renderTabContent()}
        </div>
      </motion.div>
    </div>
  );
};

const OverviewContent: React.FC<{ stats: any[] }> = ({ stats }) => (
  <div className="space-y-6">
    {/* Stats Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <StatsCard
          key={stat.title}
          {...stat}
          delay={index * 0.1}
        />
      ))}
    </div>

    {/* Attendance Overview */}
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Your Attendance Trend
      </h3>
      <AttendanceChart />
    </div>

    {/* Today's Schedule and Subject Performance */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Today's Classes
        </h3>
        <div className="space-y-3">
          {[
            { time: '09:00 AM', subject: 'Data Structures', teacher: 'Prof. Chen', room: 'Lab 1', status: 'present' },
            { time: '11:00 AM', subject: 'Mathematics', teacher: 'Dr. Smith', room: 'Room 201', status: 'present' },
            { time: '02:00 PM', subject: 'Web Development', teacher: 'Prof. Johnson', room: 'Lab 3', status: 'upcoming' },
            { time: '04:00 PM', subject: 'Database Lab', teacher: 'Prof. Chen', room: 'Lab 2', status: 'upcoming' }
          ].map((class_, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div>
                <div className="font-medium text-gray-900 dark:text-white">
                  {class_.subject}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  {class_.teacher} • {class_.room}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900 dark:text-white">
                  {class_.time}
                </div>
                <div className={`text-xs px-2 py-1 rounded-full ${
                  class_.status === 'present' 
                    ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                    : 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400'
                }`}>
                  {class_.status === 'present' ? 'Present' : 'Upcoming'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Subject Performance
        </h3>
        <div className="space-y-4">
          {[
            { subject: 'Data Structures', attendance: 96, completed: 85 },
            { subject: 'Web Development', attendance: 94, completed: 92 },
            { subject: 'Mathematics', attendance: 91, completed: 78 },
            { subject: 'Database Systems', attendance: 97, completed: 89 }
          ].map((subject) => (
            <div key={subject.subject} className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-gray-900 dark:text-white">{subject.subject}</span>
                <span className="text-gray-500 dark:text-gray-400">{subject.attendance}% attendance</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all"
                  style={{ width: `${subject.attendance}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const StudentSettings: React.FC = () => (
  <div className="space-y-6">
    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Account Settings</h3>
    <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
      <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Change Password</h4>
      <div className="space-y-4 max-w-md">
        <input
          type="password"
          placeholder="Current Password"
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="password"
          placeholder="New Password"
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="password"
          placeholder="Confirm New Password"
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
        />
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors">
          Update Password
        </button>
      </div>
    </div>
  </div>
);

export default StudentDashboard;