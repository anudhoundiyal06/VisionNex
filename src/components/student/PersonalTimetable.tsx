import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, User, ChevronLeft, ChevronRight } from 'lucide-react';

interface ClassSchedule {
  id: string;
  subject: string;
  teacher: string;
  room: string;
  startTime: string;
  endTime: string;
  day: string;
  type: 'lecture' | 'lab' | 'tutorial';
  status?: 'current' | 'upcoming' | 'completed';
}

const PersonalTimetable: React.FC = () => {
  const [selectedWeek, setSelectedWeek] = useState(0);
  
  const schedule: ClassSchedule[] = [
    // Monday
    { id: '1', subject: 'Data Structures', teacher: 'Prof. Chen', room: 'Lab 1', startTime: '09:00', endTime: '10:30', day: 'Monday', type: 'lecture' },
    { id: '2', subject: 'Mathematics', teacher: 'Dr. Smith', room: 'Room 201', startTime: '11:00', endTime: '12:30', day: 'Monday', type: 'lecture' },
    { id: '3', subject: 'Web Development Lab', teacher: 'Prof. Johnson', room: 'Lab 3', startTime: '14:00', endTime: '15:30', day: 'Monday', type: 'lab' },
    
    // Tuesday
    { id: '4', subject: 'Algorithms', teacher: 'Prof. Chen', room: 'Room 202', startTime: '09:00', endTime: '10:30', day: 'Tuesday', type: 'lecture' },
    { id: '5', subject: 'Database Systems', teacher: 'Dr. Wilson', room: 'Lab 2', startTime: '11:00', endTime: '12:30', day: 'Tuesday', type: 'lab' },
    { id: '6', subject: 'Software Engineering', teacher: 'Prof. Davis', room: 'Room 301', startTime: '14:00', endTime: '15:30', day: 'Tuesday', type: 'lecture' },
    
    // Wednesday
    { id: '7', subject: 'Data Structures Lab', teacher: 'Prof. Chen', room: 'Lab 1', startTime: '09:00', endTime: '10:30', day: 'Wednesday', type: 'lab' },
    { id: '8', subject: 'Mathematics Tutorial', teacher: 'Dr. Smith', room: 'Room 201', startTime: '11:00', endTime: '12:30', day: 'Wednesday', type: 'tutorial' },
    { id: '9', subject: 'Project Work', teacher: 'Prof. Johnson', room: 'Lab 3', startTime: '14:00', endTime: '15:30', day: 'Wednesday', type: 'lab' },
    
    // Thursday
    { id: '10', subject: 'Computer Networks', teacher: 'Prof. Brown', room: 'Room 202', startTime: '09:00', endTime: '10:30', day: 'Thursday', type: 'lecture' },
    { id: '11', subject: 'Database Lab', teacher: 'Dr. Wilson', room: 'Lab 2', startTime: '11:00', endTime: '12:30', day: 'Thursday', type: 'lab' },
    
    // Friday
    { id: '12', subject: 'Web Development', teacher: 'Prof. Johnson', room: 'Room 301', startTime: '09:00', endTime: '10:30', day: 'Friday', type: 'lecture' },
    { id: '13', subject: 'Algorithms Lab', teacher: 'Prof. Chen', room: 'Lab 1', startTime: '11:00', endTime: '12:30', day: 'Friday', type: 'lab' },
    
    // Saturday
    { id: '14', subject: 'Seminar', teacher: 'Guest Speaker', room: 'Auditorium', startTime: '10:00', endTime: '11:30', day: 'Saturday', type: 'lecture' }
  ];

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const timeSlots = ['09:00-10:30', '11:00-12:30', '14:00-15:30', '16:00-17:30'];

  const getClassForSlot = (day: string, timeSlot: string) => {
    const [startTime] = timeSlot.split('-');
    return schedule.find(cls => cls.day === day && cls.startTime === startTime);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'lecture':
        return 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800';
      case 'lab':
        return 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800';
      case 'tutorial':
        return 'bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800';
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600';
    }
  };

  const getCurrentDayClasses = () => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    return schedule.filter(cls => cls.day === today);
  };

  const upcomingClasses = getCurrentDayClasses();

  return (
    <div className="space-y-6">
      {/* Today's Highlights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 rounded-xl text-white"
      >
        <h3 className="text-lg font-semibold mb-4">Today's Schedule</h3>
        {upcomingClasses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcomingClasses.slice(0, 2).map((cls, index) => (
              <div key={cls.id} className="bg-white/20 backdrop-blur-sm p-4 rounded-lg">
                <div className="font-semibold">{cls.subject}</div>
                <div className="text-sm opacity-90">
                  {cls.startTime} - {cls.endTime} • {cls.room}
                </div>
                <div className="text-sm opacity-80">{cls.teacher}</div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-blue-100">No classes scheduled for today</p>
        )}
      </motion.div>

      {/* Weekly Timetable */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden"
      >
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Weekly Timetable
            </h3>
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                <ChevronLeft className="h-5 w-5 text-gray-600 dark:text-gray-300" />
              </button>
              <span className="text-sm text-gray-600 dark:text-gray-300">
                Week {selectedWeek + 1}
              </span>
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                <ChevronRight className="h-5 w-5 text-gray-600 dark:text-gray-300" />
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Time
                </th>
                {days.map(day => (
                  <th key={day} className="px-4 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {timeSlots.map((timeSlot) => (
                <tr key={timeSlot}>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    {timeSlot}
                  </td>
                  {days.map(day => {
                    const classItem = getClassForSlot(day, timeSlot);
                    return (
                      <td key={`${day}-${timeSlot}`} className="px-2 py-4">
                        {classItem ? (
                          <div className={`p-3 rounded-lg border ${getTypeColor(classItem.type)}`}>
                            <div className="font-semibold text-xs mb-1">
                              {classItem.subject}
                            </div>
                            <div className="text-xs opacity-80">
                              {classItem.teacher}
                            </div>
                            <div className="text-xs opacity-70 flex items-center mt-1">
                              <MapPin className="h-3 w-3 mr-1" />
                              {classItem.room}
                            </div>
                          </div>
                        ) : (
                          <div className="h-16 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600"></div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm"
      >
        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Legend</h4>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-blue-100 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded"></div>
            <span className="text-sm text-gray-600 dark:text-gray-300">Lecture</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-100 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded"></div>
            <span className="text-sm text-gray-600 dark:text-gray-300">Lab</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-purple-100 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded"></div>
            <span className="text-sm text-gray-600 dark:text-gray-300">Tutorial</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PersonalTimetable;