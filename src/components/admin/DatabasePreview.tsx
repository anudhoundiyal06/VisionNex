import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Database, Users, Eye, Calendar, BarChart3, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react';

interface DatabaseStats {
  users: number;
  faceRegistrations: number;
  attendanceRecords: number;
  kioskSessions: number;
  dailyTopics: number;
}

interface RecentActivity {
  id: string;
  type: string;
  description: string;
  timestamp: string;
  status: 'success' | 'error' | 'pending';
}

const DatabasePreview: React.FC = () => {
  const [stats, setStats] = useState<DatabaseStats>({
    users: 0,
    faceRegistrations: 0,
    attendanceRecords: 0,
    kioskSessions: 0,
    dailyTopics: 0
  });
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'disconnected' | 'checking'>('checking');

  useEffect(() => {
    fetchDatabaseStats();
    fetchRecentActivity();
    checkConnection();
  }, []);

  const checkConnection = async () => {
    setConnectionStatus('checking');
    try {
      // Simulate connection check
      await new Promise(resolve => setTimeout(resolve, 1000));
      setConnectionStatus('connected');
    } catch (error) {
      setConnectionStatus('disconnected');
    }
  };

  const fetchDatabaseStats = async () => {
    setIsLoading(true);
    try {
      // In a real app, this would be an API call
      // Simulating database stats
      await new Promise(resolve => setTimeout(resolve, 800));
      
      setStats({
        users: 3254,
        faceRegistrations: 2876,
        attendanceRecords: 187429,
        kioskSessions: 4521,
        dailyTopics: 342
      });
    } catch (error) {
      console.error('Error fetching database stats:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const fetchRecentActivity = async () => {
    setIsLoading(true);
    try {
      // In a real app, this would be an API call
      // Simulating recent activity
      await new Promise(resolve => setTimeout(resolve, 600));
      
      setRecentActivity([
        {
          id: '1',
          type: 'user',
          description: 'New student registered: Alex Johnson',
          timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
          status: 'success'
        },
        {
          id: '2',
          type: 'attendance',
          description: 'Batch attendance recorded: BCA-26-A',
          timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
          status: 'success'
        },
        {
          id: '3',
          type: 'face',
          description: 'Face registration: Sarah Wilson',
          timestamp: new Date(Date.now() - 30 * 60000).toISOString(),
          status: 'success'
        },
        {
          id: '4',
          type: 'kiosk',
          description: 'Kiosk session started: Lab 3',
          timestamp: new Date(Date.now() - 45 * 60000).toISOString(),
          status: 'success'
        },
        {
          id: '5',
          type: 'backup',
          description: 'Database backup completed',
          timestamp: new Date(Date.now() - 120 * 60000).toISOString(),
          status: 'success'
        },
        {
          id: '6',
          type: 'error',
          description: 'Failed face recognition attempt: Unknown user',
          timestamp: new Date(Date.now() - 180 * 60000).toISOString(),
          status: 'error'
        },
        {
          id: '7',
          type: 'topic',
          description: 'New daily topic added: Advanced React Patterns',
          timestamp: new Date(Date.now() - 240 * 60000).toISOString(),
          status: 'success'
        }
      ]);
    } catch (error) {
      console.error('Error fetching recent activity:', error);
    } finally {
      setIsLoading(false);
    }
  };



  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'face_registration':
        return <Eye className="h-4 w-4" />;
      case 'kiosk_session':
        return <Camera className="h-4 w-4" />;
      case 'attendance_record':
        return <Calendar className="h-4 w-4" />;
      case 'user_creation':
        return <Users className="h-4 w-4" />;
      default:
        return <Database className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'text-green-600 dark:text-green-400';
      case 'error':
        return 'text-red-600 dark:text-red-400';
      case 'pending':
        return 'text-yellow-600 dark:text-yellow-400';
      default:
        return 'text-gray-600 dark:text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Database Overview</h2>
          <p className="text-gray-600 dark:text-gray-300">MongoDB collections and EdenAI integration status</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${
            connectionStatus === 'connected' 
              ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300'
              : connectionStatus === 'disconnected'
              ? 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-300'
              : 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300'
          }`}>
            {connectionStatus === 'connected' ? (
              <CheckCircle className="h-4 w-4" />
            ) : connectionStatus === 'disconnected' ? (
              <AlertCircle className="h-4 w-4" />
            ) : (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current" />
            )}
            <span className="text-sm font-medium">
              {connectionStatus === 'connected' ? 'Connected' : 
               connectionStatus === 'disconnected' ? 'Disconnected' : 'Checking...'}
            </span>
          </div>
          <button
            onClick={() => {
              fetchDatabaseStats();
              fetchRecentActivity();
              checkConnection();
            }}
            disabled={isLoading}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center space-x-2"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Database Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm text-center"
        >
          <Users className="h-8 w-8 text-blue-600 dark:text-blue-400 mx-auto mb-3" />
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {isLoading ? '...' : stats.users.toLocaleString()}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Users</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm text-center"
        >
          <Eye className="h-8 w-8 text-purple-600 dark:text-purple-400 mx-auto mb-3" />
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {isLoading ? '...' : stats.faceRegistrations.toLocaleString()}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Face Registrations</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm text-center"
        >
          <Calendar className="h-8 w-8 text-green-600 dark:text-green-400 mx-auto mb-3" />
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {isLoading ? '...' : stats.attendanceRecords.toLocaleString()}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Attendance Records</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm text-center"
        >
          <Camera className="h-8 w-8 text-orange-600 dark:text-orange-400 mx-auto mb-3" />
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {isLoading ? '...' : stats.kioskSessions.toLocaleString()}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Kiosk Sessions</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm text-center"
        >
          <BarChart3 className="h-8 w-8 text-teal-600 dark:text-teal-400 mx-auto mb-3" />
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {isLoading ? '...' : stats.dailyTopics.toLocaleString()}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Daily Topics</div>
        </motion.div>
      </div>

      {/* Database Schema Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            MongoDB Collections
          </h3>
          <div className="space-y-4">
            {[
              { name: 'users', description: 'Student, teacher, admin, and employee profiles', icon: Users },
              { name: 'faceregistrations', description: 'EdenAI face IDs and recognition data', icon: Eye },
              { name: 'attendances', description: 'Attendance records with AI recognition metadata', icon: Calendar },
              { name: 'kiosksessions', description: 'Complete kiosk workflow tracking', icon: Camera },
              { name: 'dailytopics', description: 'Teacher-submitted daily lesson content', icon: BarChart3 }
            ].map((collection, index) => (
              <div key={collection.name} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <collection.icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">{collection.name}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">{collection.description}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recent Database Activity
          </h3>
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {recentActivity.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className={`p-2 rounded-lg ${
                  activity.status === 'success' 
                    ? 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400'
                    : activity.status === 'error'
                    ? 'bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400'
                    : 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400'
                }`}>
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-900 dark:text-white">
                    {activity.description}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {activity.timestamp}
                  </div>
                </div>
                <div className={`text-xs px-2 py-1 rounded-full ${
                  activity.status === 'success' 
                    ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300'
                    : activity.status === 'error'
                    ? 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-300'
                    : 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-300'
                }`}>
                  {activity.status}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* EdenAI Integration Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-gradient-to-r from-purple-500 to-blue-600 p-6 rounded-xl text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold mb-2">EdenAI Integration</h3>
            <p className="text-purple-100">
              Advanced face recognition powered by multiple AI providers
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">99.9%</div>
            <div className="text-purple-100 text-sm">Accuracy Rate</div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 p-4 rounded-lg">
            <div className="text-lg font-semibold">Amazon Rekognition</div>
            <div className="text-purple-100 text-sm">Primary Provider</div>
          </div>
          <div className="bg-white/10 p-4 rounded-lg">
            <div className="text-lg font-semibold">Microsoft Face API</div>
            <div className="text-purple-100 text-sm">Fallback Provider</div>
          </div>
          <div className="bg-white/10 p-4 rounded-lg">
            <div className="text-lg font-semibold">Google Vision</div>
            <div className="text-purple-100 text-sm">Quality Check</div>
          </div>
        </div>
      </motion.div>

      {/* Database Schema Visualization */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm"
      >
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          Database Schema Relationships
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Users Collection */}
          <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              <h4 className="font-semibold text-gray-900 dark:text-white">Users</h4>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
              <div>• name, email, password</div>
              <div>• role (admin/teacher/student/employee)</div>
              <div>• course, batch, division</div>
              <div>• department, subjects</div>
            </div>
          </div>

          {/* Face Registrations Collection */}
          <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Eye className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              <h4 className="font-semibold text-gray-900 dark:text-white">Face Registrations</h4>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
              <div>• user (ref: Users)</div>
              <div>• faceId (EdenAI)</div>
              <div>• registrationImages[]</div>
              <div>• qualityMetrics</div>
            </div>
          </div>

          {/* Kiosk Sessions Collection */}
          <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Camera className="h-5 w-5 text-orange-600 dark:text-orange-400" />
              <h4 className="font-semibold text-gray-900 dark:text-white">Kiosk Sessions</h4>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
              <div>• sessionId, kioskLocation</div>
              <div>• detectionAttempt</div>
              <div>• recognitionResult</div>
              <div>• workflow steps</div>
            </div>
          </div>

          {/* Attendance Collection */}
          <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Calendar className="h-5 w-5 text-green-600 dark:text-green-400" />
              <h4 className="font-semibold text-gray-900 dark:text-white">Attendance</h4>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
              <div>• student (ref: Users)</div>
              <div>• subject, course, batch</div>
              <div>• status, markedBy</div>
              <div>• recognitionData</div>
            </div>
          </div>

          {/* Daily Topics Collection */}
          <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-3">
              <BarChart3 className="h-5 w-5 text-teal-600 dark:text-teal-400" />
              <h4 className="font-semibold text-gray-900 dark:text-white">Daily Topics</h4>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
              <div>• teacher (ref: Users)</div>
              <div>• topic, description</div>
              <div>• objectives[], homework</div>
              <div>• syllabusProgress</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default DatabasePreview;