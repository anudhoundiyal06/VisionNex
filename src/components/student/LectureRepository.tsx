import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Play, Search, Filter, Calendar, BookOpen } from 'lucide-react';

interface LectureContent {
  id: string;
  title: string;
  subject: string;
  teacher: string;
  date: string;
  type: 'slides' | 'video' | 'notes' | 'assignment';
  size: string;
  duration?: string;
  summary: string;
}

const LectureRepository: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedType, setSelectedType] = useState('');

  const lectureContent: LectureContent[] = [
    {
      id: '1',
      title: 'Introduction to Arrays and Linked Lists',
      subject: 'Data Structures',
      teacher: 'Prof. Chen',
      date: '2025-01-15',
      type: 'slides',
      size: '2.4 MB',
      summary: 'Comprehensive overview of array operations, memory allocation, and linked list implementation with practical examples.'
    },
    {
      id: '2',
      title: 'Array Operations - Lecture Recording',
      subject: 'Data Structures',
      teacher: 'Prof. Chen',
      date: '2025-01-15',
      type: 'video',
      size: '145 MB',
      duration: '1h 30m',
      summary: 'Complete lecture recording covering array traversal, insertion, deletion, and searching algorithms with live coding examples.'
    },
    {
      id: '3',
      title: 'Stack and Queue Implementation',
      subject: 'Data Structures',
      teacher: 'Prof. Chen',
      date: '2025-01-18',
      type: 'notes',
      size: '1.8 MB',
      summary: 'Detailed notes on stack and queue data structures, including LIFO/FIFO principles and real-world applications.'
    },
    {
      id: '4',
      title: 'Assignment 1: Array Problems',
      subject: 'Data Structures',
      teacher: 'Prof. Chen',
      date: '2025-01-20',
      type: 'assignment',
      size: '0.5 MB',
      summary: 'Practice problems covering array manipulation, searching, and sorting with submission guidelines and grading rubric.'
    },
    {
      id: '5',
      title: 'Calculus Fundamentals',
      subject: 'Mathematics',
      teacher: 'Dr. Smith',
      date: '2025-01-16',
      type: 'slides',
      size: '3.2 MB',
      summary: 'Introduction to differential calculus, limits, and derivatives with graphical representations and practical applications.'
    },
    {
      id: '6',
      title: 'HTML5 and CSS3 Basics',
      subject: 'Web Development',
      teacher: 'Prof. Johnson',
      date: '2025-01-17',
      type: 'video',
      size: '98 MB',
      duration: '45m',
      summary: 'Hands-on tutorial covering modern HTML5 semantic elements and CSS3 styling techniques for responsive web design.'
    }
  ];

  const subjects = ['Data Structures', 'Mathematics', 'Web Development', 'Database Systems'];
  const contentTypes = ['slides', 'video', 'notes', 'assignment'];

  const filteredContent = lectureContent.filter(content => {
    const matchesSearch = content.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         content.summary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = !selectedSubject || content.subject === selectedSubject;
    const matchesType = !selectedType || content.type === selectedType;
    
    return matchesSearch && matchesSubject && matchesType;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Play className="h-5 w-5" />;
      case 'slides':
        return <FileText className="h-5 w-5" />;
      case 'notes':
        return <BookOpen className="h-5 w-5" />;
      case 'assignment':
        return <FileText className="h-5 w-5" />;
      default:
        return <FileText className="h-5 w-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video':
        return 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-300';
      case 'slides':
        return 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300';
      case 'notes':
        return 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300';
      case 'assignment':
        return 'bg-orange-100 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300';
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Lecture Repository</h3>
        <p className="text-gray-600 dark:text-gray-300">Access all your course materials and lecture content</p>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search content..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Subjects</option>
            {subjects.map(subject => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>

          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Types</option>
            {contentTypes.map(type => (
              <option key={type} value={type} className="capitalize">{type}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredContent.map((content, index) => (
          <motion.div
            key={content.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-2 rounded-lg ${getTypeColor(content.type)}`}>
                {getTypeIcon(content.type)}
              </div>
              <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${getTypeColor(content.type)}`}>
                {content.type}
              </span>
            </div>

            <h4 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
              {content.title}
            </h4>

            <div className="text-sm text-gray-600 dark:text-gray-300 mb-3">
              <div className="flex items-center space-x-4 mb-2">
                <span>{content.subject}</span>
                <span>•</span>
                <span>{content.teacher}</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>{content.date}</span>
                </div>
                <span>•</span>
                <span>{content.size}</span>
                {content.duration && (
                  <>
                    <span>•</span>
                    <span>{content.duration}</span>
                  </>
                )}
              </div>
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
              {content.summary}
            </p>

            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Download</span>
            </button>
          </motion.div>
        ))}
      </div>

      {/* Summary Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm"
      >
        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Content Summary</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {contentTypes.map(type => {
            const count = lectureContent.filter(content => content.type === type).length;
            return (
              <div key={type} className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{count}</div>
                <div className="text-sm text-gray-600 dark:text-gray-300 capitalize">{type}s</div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

export default LectureRepository;