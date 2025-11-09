import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Plus, Edit, Trash2, Users } from 'lucide-react';
import Modal from '../ui/Modal';

interface ScheduleItem {
  id: string;
  subject: string;
  teacher: string;
  course: string;
  batch: string;
  division: string;
  room: string;
  startTime: string;
  endTime: string;
  day: string;
}

const ScheduleManager: React.FC = () => {
  const [schedules, setSchedules] = useState<ScheduleItem[]>([
    {
      id: '1',
      subject: 'Data Structures',
      teacher: 'Prof. Michael Chen',
      course: 'BCA',
      batch: '26',
      division: 'A',
      room: 'Lab 1',
      startTime: '09:00',
      endTime: '10:30',
      day: 'Monday'
    },
    {
      id: '2',
      subject: 'Mathematics',
      teacher: 'Dr. Sarah Wilson',
      course: 'BCA',
      batch: '26',
      division: 'A',
      room: 'Room 201',
      startTime: '11:00',
      endTime: '12:30',
      day: 'Monday'
    },
    {
      id: '3',
      subject: 'Web Development',
      teacher: 'Prof. Michael Chen',
      course: 'BCA',
      batch: '26',
      division: 'A',
      room: 'Lab 2',
      startTime: '14:00',
      endTime: '15:30',
      day: 'Monday'
    },
    {
      id: '4',
      subject: 'Database Management',
      teacher: 'Dr. Emily Rodriguez',
      course: 'BCA',
      batch: '26',
      division: 'B',
      room: 'Lab 3',
      startTime: '09:00',
      endTime: '10:30',
      day: 'Tuesday'
    },
    {
      id: '5',
      subject: 'Programming Fundamentals',
      teacher: 'Prof. James Wilson',
      course: 'BCA',
      batch: '26',
      division: 'A',
      room: 'Room 105',
      startTime: '11:00',
      endTime: '12:30',
      day: 'Tuesday'
    },
    {
      id: '6',
      subject: 'Computer Networks',
      teacher: 'Dr. Lisa Kumar',
      course: 'BCA',
      batch: '26',
      division: 'A',
      room: 'Lab 1',
      startTime: '14:00',
      endTime: '15:30',
      day: 'Tuesday'
    },
    {
      id: '7',
      subject: 'Artificial Intelligence',
      teacher: 'Prof. Robert Zhang',
      course: 'BCA',
      batch: '26',
      division: 'A',
      room: 'Lab 4',
      startTime: '09:00',
      endTime: '10:30',
      day: 'Wednesday'
    },
    {
      id: '8',
      subject: 'Software Engineering',
      teacher: 'Dr. Sarah Wilson',
      course: 'BCA',
      batch: '26',
      division: 'A',
      room: 'Lab 3',
      startTime: '14:00',
      endTime: '15:30',
      day: 'Monday'
    }
  ]);

  const [selectedDay, setSelectedDay] = useState('Monday');
  const [selectedCourse, setSelectedCourse] = useState('BCA');
  const [selectedBatch, setSelectedBatch] = useState('26');
  const [selectedDivision, setSelectedDivision] = useState('A');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState<ScheduleItem | null>(null);

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const courses = ['BCA', 'BTech', 'BSc', 'Data Science', 'Mathematics'];
  const batches = ['25', '26', '27'];
  const divisions = ['A', 'B', 'C', 'D'];
  const timeSlots = [
    '09:00-10:30', '11:00-12:30', '14:00-15:30', '16:00-17:30'
  ];

  const filteredSchedules = schedules.filter(schedule => 
    schedule.day === selectedDay &&
    schedule.course === selectedCourse &&
    schedule.batch === selectedBatch &&
    schedule.division === selectedDivision
  );

  const handleAddSchedule = (scheduleData: Partial<ScheduleItem>) => {
    const newSchedule: ScheduleItem = {
      id: Date.now().toString(),
      subject: scheduleData.subject || '',
      teacher: scheduleData.teacher || '',
      course: selectedCourse,
      batch: selectedBatch,
      division: selectedDivision,
      room: scheduleData.room || '',
      startTime: scheduleData.startTime || '',
      endTime: scheduleData.endTime || '',
      day: selectedDay
    };
    setSchedules(prev => [...prev, newSchedule]);
    setIsAddModalOpen(false);
  };

  const handleEditSchedule = (scheduleData: ScheduleItem) => {
    setSchedules(prev => prev.map(s => s.id === scheduleData.id ? scheduleData : s));
    setEditingSchedule(null);
  };

  const handleDeleteSchedule = (scheduleId: string) => {
    if (confirm('Are you sure you want to delete this schedule?')) {
      setSchedules(prev => prev.filter(s => s.id !== scheduleId));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Schedule Management</h2>
          <p className="text-gray-600 dark:text-gray-300">Manage timetables and class schedules</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Add Schedule</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            {courses.map(course => (
              <option key={course} value={course}>{course}</option>
            ))}
          </select>

          <select
            value={selectedBatch}
            onChange={(e) => setSelectedBatch(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            {batches.map(batch => (
              <option key={batch} value={batch}>Batch 20{batch}</option>
            ))}
          </select>

          <select
            value={selectedDivision}
            onChange={(e) => setSelectedDivision(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            {divisions.map(division => (
              <option key={division} value={division}>Division {division}</option>
            ))}
          </select>

          <select
            value={selectedDay}
            onChange={(e) => setSelectedDay(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            {days.map(day => (
              <option key={day} value={day}>{day}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Schedule Grid */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {selectedCourse} - Batch {selectedBatch} - Division {selectedDivision} - {selectedDay}
          </h3>
        </div>

        <div className="p-6">
          {filteredSchedules.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400">No classes scheduled for this day</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredSchedules.map((schedule, index) => (
                <motion.div
                  key={schedule.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                      <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {schedule.subject}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {schedule.teacher} • {schedule.room}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {schedule.startTime} - {schedule.endTime}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        90 minutes
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setEditingSchedule(schedule)}
                        className="p-2 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteSchedule(schedule.id)}
                        className="p-2 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add Schedule Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Schedule"
        size="md"
      >
        <ScheduleForm
          onSubmit={handleAddSchedule}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>

      {/* Edit Schedule Modal */}
      <Modal
        isOpen={!!editingSchedule}
        onClose={() => setEditingSchedule(null)}
        title="Edit Schedule"
        size="md"
      >
        {editingSchedule && (
          <ScheduleForm
            schedule={editingSchedule}
            onSubmit={handleEditSchedule}
            onCancel={() => setEditingSchedule(null)}
          />
        )}
      </Modal>
    </div>
  );
};

interface ScheduleFormProps {
  schedule?: ScheduleItem;
  onSubmit: (schedule: any) => void;
  onCancel: () => void;
}

const ScheduleForm: React.FC<ScheduleFormProps> = ({ schedule, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    subject: schedule?.subject || '',
    teacher: schedule?.teacher || '',
    room: schedule?.room || '',
    startTime: schedule?.startTime || '',
    endTime: schedule?.endTime || ''
  });

  const subjects = ['Data Structures', 'Algorithms', 'Web Development', 'Mathematics', 'Physics'];
  const teachers = ['Prof. Michael Chen', 'Dr. Sarah Wilson', 'Prof. David Rodriguez'];
  const rooms = ['Lab 1', 'Lab 2', 'Lab 3', 'Room 201', 'Room 202', 'Room 301'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(schedule ? { ...schedule, ...formData } : formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Subject
        </label>
        <select
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Select Subject</option>
          {subjects.map(subject => (
            <option key={subject} value={subject}>{subject}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Teacher
        </label>
        <select
          name="teacher"
          value={formData.teacher}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Select Teacher</option>
          {teachers.map(teacher => (
            <option key={teacher} value={teacher}>{teacher}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Room
        </label>
        <select
          name="room"
          value={formData.room}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Select Room</option>
          {rooms.map(room => (
            <option key={room} value={room}>{room}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Start Time
          </label>
          <input
            type="time"
            name="startTime"
            value={formData.startTime}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            End Time
          </label>
          <input
            type="time"
            name="endTime"
            value={formData.endTime}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="flex space-x-4 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-2 rounded-lg font-semibold transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold transition-colors"
        >
          {schedule ? 'Update' : 'Add'} Schedule
        </button>
      </div>
    </form>
  );
};

export default ScheduleManager;