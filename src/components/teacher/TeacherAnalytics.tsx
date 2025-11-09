import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, BookOpen, Clock } from 'lucide-react';
import AttendanceChart from '../charts/AttendanceChart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const TeacherAnalytics: React.FC = () => {
  const engagementData = [
    { subject: 'Data Structures', engagement: 92, attendance: 89 },
    { subject: 'Algorithms', engagement: 88, attendance: 94 },
    { subject: 'Web Dev', engagement: 95, attendance: 91 },
    { subject: 'Database', engagement: 87, attendance: 86 }
  ];

  const performanceMetrics = [
    { metric: 'Student Satisfaction', value: 4.8, max: 5 },
    { metric: 'Syllabus Completion', value: 78, max: 100 },
    { metric: 'Assignment Submission', value: 92, max: 100 },
    { metric: 'Class Participation', value: 85, max: 100 }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Teaching Analytics</h3>
        <p className="text-gray-600 dark:text-gray-300">Insights into your teaching effectiveness and student engagement</p>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceMetrics.map((metric, index) => (
          <motion.div
            key={metric.metric}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                {metric.metric}
              </h4>
              <TrendingUp className="h-4 w-4 text-green-500" />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {metric.max === 5 ? metric.value.toFixed(1) : `${metric.value}%`}
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${(metric.value / metric.max) * 100}%` }}
              ></div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Class Attendance Trends
          </h3>
          <AttendanceChart />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Subject Engagement vs Attendance
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="subject" className="text-gray-600 dark:text-gray-300" fontSize={12} />
              <YAxis className="text-gray-600 dark:text-gray-300" fontSize={12} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: 'none',
                  borderRadius: '8px',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Bar dataKey="engagement" fill="#3B82F6" name="Engagement %" />
              <Bar dataKey="attendance" fill="#10B981" name="Attendance %" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent Classes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm"
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Recent Class Performance
        </h3>
        <div className="space-y-4">
          {[
            { subject: 'Data Structures', course: 'BCA-26-A', attendance: 94, engagement: 92, date: 'Today' },
            { subject: 'Algorithms', course: 'BCA-26-B', attendance: 89, engagement: 88, date: 'Yesterday' },
            { subject: 'Web Development', course: 'BCA-25-A', attendance: 96, engagement: 95, date: 'Jan 20' }
          ].map((class_, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div>
                <div className="font-semibold text-gray-900 dark:text-white">
                  {class_.subject}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  {class_.course} • {class_.date}
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <div className="text-sm font-medium text-gray-900 dark:text-white">
                    {class_.attendance}%
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    Attendance
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-medium text-gray-900 dark:text-white">
                    {class_.engagement}%
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    Engagement
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default TeacherAnalytics;