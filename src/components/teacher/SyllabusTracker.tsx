import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, CheckCircle, Clock, Plus, Edit } from 'lucide-react';

interface SyllabusItem {
  id: string;
  topic: string;
  subject: string;
  course: string;
  batch: string;
  division: string;
  status: 'completed' | 'in-progress' | 'pending';
  completedDate?: string;
  estimatedHours: number;
  actualHours?: number;
}

const SyllabusTracker: React.FC = () => {
  const [syllabusItems, setSyllabusItems] = useState<SyllabusItem[]>([
    {
      id: '1',
      topic: 'Introduction to Arrays',
      subject: 'Data Structures',
      course: 'BCA',
      batch: '26',
      division: 'A',
      status: 'completed',
      completedDate: '2025-01-15',
      estimatedHours: 4,
      actualHours: 3.5
    },
    {
      id: '2',
      topic: 'Linked Lists Implementation',
      subject: 'Data Structures',
      course: 'BCA',
      batch: '26',
      division: 'A',
      status: 'completed',
      completedDate: '2025-01-18',
      estimatedHours: 6,
      actualHours: 5.5
    },
    {
      id: '3',
      topic: 'Stack and Queue Operations',
      subject: 'Data Structures',
      course: 'BCA',
      batch: '26',
      division: 'A',
      status: 'in-progress',
      estimatedHours: 5
    },
    {
      id: '4',
      topic: 'Binary Trees',
      subject: 'Data Structures',
      course: 'BCA',
      batch: '26',
      division: 'A',
      status: 'pending',
      estimatedHours: 8
    }
  ]);

  const [selectedSubject, setSelectedSubject] = useState('Data Structures');
  const [selectedCourse, setSelectedCourse] = useState('BCA');

  const subjects = ['Data Structures', 'Algorithms', 'Web Development', 'Database Systems'];
  const courses = ['BCA', 'BTech', 'BSc'];

  const filteredItems = syllabusItems.filter(item => 
    item.subject === selectedSubject && item.course === selectedCourse
  );

  const completionStats = {
    completed: filteredItems.filter(item => item.status === 'completed').length,
    inProgress: filteredItems.filter(item => item.status === 'in-progress').length,
    pending: filteredItems.filter(item => item.status === 'pending').length,
    total: filteredItems.length
  };

  const completionPercentage = (completionStats.completed / completionStats.total) * 100;

  const updateItemStatus = (itemId: string, newStatus: SyllabusItem['status']) => {
    setSyllabusItems(prev => prev.map(item => 
      item.id === itemId 
        ? { 
            ...item, 
            status: newStatus,
            completedDate: newStatus === 'completed' ? new Date().toISOString().split('T')[0] : undefined,
            actualHours: newStatus === 'completed' ? item.estimatedHours : undefined
          }
        : item
    ));
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Syllabus Progress</h3>
        <p className="text-gray-600 dark:text-gray-300">Track and manage your teaching progress across subjects</p>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            {subjects.map(subject => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>

          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            {courses.map(course => (
              <option key={course} value={course}>{course}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
              {Math.round(completionPercentage)}%
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300">Completed</div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-3">
              <div
                className="bg-green-600 h-2 rounded-full transition-all"
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm text-center"
        >
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">
            {completionStats.completed}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Topics Done</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm text-center"
        >
          <div className="text-2xl font-bold text-orange-600 dark:text-orange-400 mb-2">
            {completionStats.inProgress}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">In Progress</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm text-center"
        >
          <div className="text-2xl font-bold text-gray-600 dark:text-gray-400 mb-2">
            {completionStats.pending}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Pending</div>
        </motion.div>
      </div>

      {/* Syllabus Items */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden"
      >
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {selectedSubject} - {selectedCourse}
            </h3>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Add Topic</span>
            </button>
          </div>
        </div>

        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-full ${
                    item.status === 'completed' ? 'bg-green-100 dark:bg-green-900/20' :
                    item.status === 'in-progress' ? 'bg-orange-100 dark:bg-orange-900/20' :
                    'bg-gray-100 dark:bg-gray-700'
                  }`}>
                    {item.status === 'completed' ? (
                      <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                    ) : (
                      <Clock className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {item.topic}
                    </h4>
                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      Estimated: {item.estimatedHours}h
                      {item.actualHours && ` • Actual: ${item.actualHours}h`}
                      {item.completedDate && ` • Completed: ${item.completedDate}`}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <select
                    value={item.status}
                    onChange={(e) => updateItemStatus(item.id, e.target.value as SyllabusItem['status'])}
                    className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                  <button className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                    <Edit className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default SyllabusTracker;