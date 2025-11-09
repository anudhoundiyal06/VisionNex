import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, BookOpen, Calendar, TrendingUp, CheckCircle, BarChart3, Settings } from 'lucide-react';
import StatsCard from '../../components/dashboard/StatsCard';
import AttendanceMarker from '../../components/attendance/AttendanceMarker';
import TeacherAnalytics from '../../components/teacher/TeacherAnalytics';
import SyllabusTracker from '../../components/teacher/SyllabusTracker';
import StudentRoster from '../../components/teacher/StudentRoster';
import DailyTopicForm from '../../components/teacher/DailyTopicForm';

const TeacherDashboard: React.FC = () => {
  const [showAttendanceMarker, setShowAttendanceMarker] = useState(false);
  const [showDailyTopicForm, setShowDailyTopicForm] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    {
      title: 'My Students',
      value: '156',
      change: '+4',
      changeType: 'positive' as const,
      icon: Users
    },
    {
      title: 'Classes Today',
      value: '5',
      change: '2 remaining',
      changeType: 'neutral' as const,
      icon: BookOpen
    },
    {
      title: 'Avg Attendance',
      value: '92.3%',
      change: '+2.1%',
      changeType: 'positive' as const,
      icon: TrendingUp
    },
    {
      title: 'Completed',
      value: '3',
      change: 'Classes today',
      changeType: 'positive' as const,
      icon: CheckCircle
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'attendance', label: 'Mark Attendance', icon: Users },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'syllabus', label: 'Syllabus', icon: BookOpen },
    { id: 'students', label: 'My Students', icon: Users }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'attendance':
        return <AttendanceMarker onClose={() => setActiveTab('overview')} />;
      case 'analytics':
        return <TeacherAnalytics />;
      case 'syllabus':
        return <SyllabusTracker />;
      case 'students':
        return <StudentRoster />;
      default:
        return <OverviewContent 
          stats={stats} 
          onMarkAttendance={() => setShowAttendanceMarker(true)}
          onAddDailyTopic={() => setShowDailyTopicForm(true)}
        />;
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
          Good morning, Prof. Chen
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          Ready to engage with your students today?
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

      {/* Attendance Marker Modal */}
      {showAttendanceMarker && (
        <AttendanceMarker onClose={() => setShowAttendanceMarker(false)} />
      )}

      {/* Daily Topic Form Modal */}
      {showDailyTopicForm && (
        <DailyTopicForm 
          onClose={() => setShowDailyTopicForm(false)}
          onSuccess={() => {
            // Refresh data or update state as needed
            console.log('Daily topic added successfully');
          }}
        />
      )}
    </div>
  );
};

const OverviewContent: React.FC<{ 
  stats: any[]; 
  onMarkAttendance: () => void;
  onAddDailyTopic: () => void;
}> = ({ stats, onMarkAttendance, onAddDailyTopic }) => (
  <div className="space-y-6">
    {/* Quick Actions */}
    <div className="flex flex-wrap gap-4">
      <button
        onClick={onMarkAttendance}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center space-x-2"
      >
        <Users className="h-5 w-5" />
        <span>Mark Attendance</span>
      </button>
      <button
        onClick={onAddDailyTopic}
        className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center space-x-2"
      >
        <BookOpen className="h-5 w-5" />
        <span>Add Daily Topic</span>
      </button>
      <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center space-x-2">
        <Calendar className="h-5 w-5" />
        <span>View Schedule</span>
      </button>
    </div>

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

    {/* Today's Schedule */}
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Today's Schedule
      </h3>
      <div className="space-y-4">
        {[
          { time: '09:00 AM', subject: 'Data Structures', course: 'BCA-26-A', room: 'Lab 1', status: 'completed' },
          { time: '11:00 AM', subject: 'Algorithms', course: 'BCA-26-B', room: 'Room 201', status: 'completed' },
          { time: '02:00 PM', subject: 'Database Systems', course: 'BCA-25-A', room: 'Lab 2', status: 'current' },
          { time: '04:00 PM', subject: 'Web Development', course: 'BCA-26-A', room: 'Lab 3', status: 'upcoming' }
        ].map((class_, index) => (
          <div
            key={index}
            className={`p-4 rounded-lg border-l-4 flex items-center justify-between ${
              class_.status === 'completed' ? 'bg-green-50 dark:bg-green-900/20 border-green-500' :
              class_.status === 'current' ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500' :
              'bg-gray-50 dark:bg-gray-700 border-gray-400'
            }`}
          >
            <div>
              <div className="font-semibold text-gray-900 dark:text-white">
                {class_.subject}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                {class_.course} • {class_.room}
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-gray-900 dark:text-white">
                {class_.time}
              </div>
              <div className={`text-xs capitalize ${
                class_.status === 'completed' ? 'text-green-600 dark:text-green-400' :
                class_.status === 'current' ? 'text-blue-600 dark:text-blue-400' :
                'text-gray-500 dark:text-gray-400'
              }`}>
                {class_.status}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default TeacherDashboard;