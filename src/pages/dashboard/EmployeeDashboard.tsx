import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Calendar, TrendingUp, Award } from 'lucide-react';
import StatsCard from '../../components/dashboard/StatsCard';
import AttendanceChart from '../../components/charts/AttendanceChart';

const EmployeeDashboard: React.FC = () => {
  const stats = [
    {
      title: 'Attendance Rate',
      value: '98.7%',
      change: '+1.2%',
      changeType: 'positive' as const,
      icon: TrendingUp
    },
    {
      title: 'Days Present',
      value: '22',
      change: 'This month',
      changeType: 'positive' as const,
      icon: Calendar
    },
    {
      title: 'Hours Worked',
      value: '176',
      change: '+8 this week',
      changeType: 'positive' as const,
      icon: Clock
    },
    {
      title: 'Performance',
      value: 'Excellent',
      change: 'Above average',
      changeType: 'positive' as const,
      icon: Award
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Hello, Emma
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          Operations Department • Here's your attendance summary.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, index) => (
          <StatsCard
            key={stat.title}
            {...stat}
            delay={index * 0.1}
          />
        ))}
      </motion.div>

      {/* Attendance Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm"
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Monthly Attendance Pattern
        </h3>
        <AttendanceChart />
      </motion.div>

      {/* Recent Check-ins */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm"
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Recent Check-ins
        </h3>
        <div className="space-y-3">
          {[
            { date: 'Today', checkIn: '08:45 AM', checkOut: 'In Progress', status: 'active' },
            { date: 'Yesterday', checkIn: '08:52 AM', checkOut: '05:30 PM', status: 'completed' },
            { date: 'Jan 20', checkIn: '08:48 AM', checkOut: '05:25 PM', status: 'completed' },
            { date: 'Jan 19', checkIn: '08:55 AM', checkOut: '05:35 PM', status: 'completed' }
          ].map((record, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="font-medium text-gray-900 dark:text-white">
                {record.date}
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-300">
                <span>In: {record.checkIn}</span>
                <span>Out: {record.checkOut}</span>
                <div className={`px-2 py-1 rounded-full text-xs ${
                  record.status === 'active' 
                    ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                    : 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400'
                }`}>
                  {record.status === 'active' ? 'Active' : 'Complete'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default EmployeeDashboard;