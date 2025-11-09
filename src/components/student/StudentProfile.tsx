import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Calendar, BookOpen, MapPin, Award } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const StudentProfile: React.FC = () => {
  const { user } = useAuth();

  const profileData = {
    personalInfo: {
      fullName: user?.name || 'Alex Johnson',
      email: user?.email || 'alex.johnson@student.edu',
      phone: '+1 (555) 123-4567',
      dateOfBirth: '2003-05-15',
      address: '123 Student Lane, University City, UC 12345'
    },
    academicInfo: {
      course: user?.course || 'BCA',
      batch: user?.batch || '26',
      division: user?.division || 'A',
      rollNumber: 'BCA-26-A-001',
      admissionDate: '2023-07-15',
      expectedGraduation: '2026-05-30'
    },
    achievements: [
      { title: 'Perfect Attendance Award', date: '2024-12-15', description: 'Maintained 100% attendance for semester' },
      { title: 'Academic Excellence', date: '2024-11-20', description: 'Top 5% in Data Structures course' },
      { title: 'Project Innovation', date: '2024-10-10', description: 'Best project in Web Development' }
    ]
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Student Profile</h3>
        <p className="text-gray-600 dark:text-gray-300">Your academic and personal information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-1"
        >
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm text-center">
            <img
              src={user?.avatar || 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200'}
              alt={profileData.personalInfo.fullName}
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
            />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {profileData.personalInfo.fullName}
            </h3>
            <p className="text-blue-600 dark:text-blue-400 mb-4">
              {profileData.academicInfo.course} - Batch {profileData.academicInfo.batch}
            </p>
            <div className="text-sm text-gray-600 dark:text-gray-300">
              Roll No: {profileData.academicInfo.rollNumber}
            </div>
          </div>
        </motion.div>

        {/* Personal Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2"
        >
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Personal Information
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Email</div>
                  <div className="text-gray-900 dark:text-white">{profileData.personalInfo.email}</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Phone</div>
                  <div className="text-gray-900 dark:text-white">{profileData.personalInfo.phone}</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Date of Birth</div>
                  <div className="text-gray-900 dark:text-white">{profileData.personalInfo.dateOfBirth}</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-gray-400" />
                <div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Address</div>
                  <div className="text-gray-900 dark:text-white">{profileData.personalInfo.address}</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Academic Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm"
      >
        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Academic Information
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center space-x-3">
            <BookOpen className="h-5 w-5 text-gray-400" />
            <div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Course & Division</div>
              <div className="text-gray-900 dark:text-white">
                {profileData.academicInfo.course} - Division {profileData.academicInfo.division}
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Calendar className="h-5 w-5 text-gray-400" />
            <div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Admission Date</div>
              <div className="text-gray-900 dark:text-white">{profileData.academicInfo.admissionDate}</div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Calendar className="h-5 w-5 text-gray-400" />
            <div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Expected Graduation</div>
              <div className="text-gray-900 dark:text-white">{profileData.academicInfo.expectedGraduation}</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm"
      >
        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Achievements & Awards
        </h4>
        <div className="space-y-4">
          {profileData.achievements.map((achievement, index) => (
            <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="p-2 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
                <Award className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div className="flex-1">
                <h5 className="font-semibold text-gray-900 dark:text-white">
                  {achievement.title}
                </h5>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                  {achievement.description}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {achievement.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default StudentProfile;