import React, { useState } from 'react';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, BookOpen, BarChart3, TrendingUp, Calendar, Clock, Settings, UserPlus, CalendarPlus } from 'lucide-react';
import StatsCard from '../../components/dashboard/StatsCard';
import AttendanceChart from '../../components/charts/AttendanceChart';
import EnrollmentChart from '../../components/charts/EnrollmentChart';
import StudentManagement from '../../components/admin/StudentManagement';
import TeacherDirectory from '../../components/admin/TeacherDirectory';
import ScheduleManager from '../../components/admin/ScheduleManager';
import DatabasePreview from '../../components/admin/DatabasePreview';
import ApiService from '../../services/api';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState([
    {
      title: 'Total Students',
      value: '2,847',
      change: '+12%',
      changeType: 'positive' as const,
      icon: Users
    },
    {
      title: 'Active Teachers',
      value: '142',
      change: '+5%',
      changeType: 'positive' as const,
      icon: BookOpen
    },
    {
      title: 'Avg Attendance',
      value: '87.5%',
      change: '+3.2%',
      changeType: 'positive' as const,
      icon: TrendingUp
    },
    {
      title: 'Live Sessions',
      value: '23',
      change: '+8',
      changeType: 'positive' as const,
      icon: Clock
    }
  ]);

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const dashboardData = await ApiService.getDashboardStats();
        
        setStats([
          {
            title: 'Total Students',
            value: dashboardData.totalStudents?.toString() || '0',
            change: '+12%',
            changeType: 'positive' as const,
            icon: Users
          },
          {
            title: 'Active Teachers',
            value: dashboardData.totalTeachers?.toString() || '0',
            change: '+5%',
            changeType: 'positive' as const,
            icon: BookOpen
          },
          {
            title: 'Avg Attendance',
            value: `${dashboardData.overallAttendanceRate || 0}%`,
            change: '+3.2%',
            changeType: 'positive' as const,
            icon: TrendingUp
          },
          {
            title: 'Live Sessions',
            value: dashboardData.activeSessions?.toString() || '0',
            change: '+8',
            changeType: 'positive' as const,
            icon: Clock
          }
        ]);
      } catch (error) {
        console.error('Failed to fetch dashboard stats:', error);
      }
    };

    fetchDashboardStats();
  }, []);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'teachers', label: 'Teachers', icon: BookOpen },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
    { id: 'database', label: 'Database', icon: Settings },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'students':
        return <StudentManagement />;
      case 'teachers':
        return <TeacherDirectory />;
      case 'schedule':
        return <ScheduleManager />;
      case 'database':
        return <DatabasePreview />;
      case 'settings':
        return <AdminSettings />;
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
          Welcome back, Dr. Wilson
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          Here's what's happening at your institution today.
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

    {/* Charts Section */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Weekly Attendance Trends
        </h3>
        <AttendanceChart />
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Course Enrollment Distribution
        </h3>
        <EnrollmentChart />
      </div>
    </div>

    {/* Recent Activity */}
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Recent Activity
      </h3>
      <div className="space-y-4">
        {[
          { action: 'New student enrolled', course: 'BCA Batch 26', time: '2 minutes ago' },
          { action: 'Attendance marked', course: 'BTech Division A', time: '5 minutes ago' },
          { action: 'Teacher added', course: 'Data Science Dept', time: '15 minutes ago' },
          { action: 'Schedule updated', course: 'Mathematics Division B', time: '1 hour ago' }
        ].map((activity, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div>
              <div className="text-sm font-medium text-gray-900 dark:text-white">
                {activity.action}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {activity.course}
              </div>
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              {activity.time}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const AdminSettings: React.FC = () => (
  <div className="space-y-6">
    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">System Settings</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Institution Settings</h4>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Institution Name
            </label>
            <input
              type="text"
              defaultValue="VisionNex University"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Academic Year
            </label>
            <select className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500">
              <option>2024-2025</option>
              <option>2025-2026</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-4">AI Settings</h4>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-700 dark:text-gray-300">Face Recognition</span>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-700 dark:text-gray-300">Liveness Detection</span>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-700 dark:text-gray-300">Auto Attendance</span>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default AdminDashboard;