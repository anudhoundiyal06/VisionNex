import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Edit, Trash2, Mail, Phone, BookOpen } from 'lucide-react';
import Modal from '../ui/Modal';
import ApiService from '../../services/api';

interface Teacher {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  subjects: string[];
  experience: number;
  avatar: string;
}

const TeacherDirectory: React.FC = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([
    {
      id: '1',
      name: 'Prof. Michael Chen',
      email: 'michael.chen@visionnex.edu',
      phone: '+1 (555) 123-4567',
      department: 'Computer Science',
      subjects: ['Data Structures', 'Algorithms', 'Web Development'],
      experience: 8,
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      id: '2',
      name: 'Dr. Sarah Wilson',
      email: 'sarah.wilson@visionnex.edu',
      phone: '+1 (555) 234-5678',
      department: 'Mathematics',
      subjects: ['Calculus', 'Statistics', 'Linear Algebra'],
      experience: 12,
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      id: '3',
      name: 'Prof. David Rodriguez',
      email: 'david.rodriguez@visionnex.edu',
      phone: '+1 (555) 345-6789',
      department: 'Data Science',
      subjects: ['Machine Learning', 'Data Mining', 'Python Programming'],
      experience: 6,
      avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);

  const departments = ['Computer Science', 'Mathematics', 'Data Science', 'Physics', 'Chemistry'];

  const filteredTeachers = teachers.filter(teacher => {
    const matchesSearch = teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         teacher.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = !selectedDepartment || teacher.department === selectedDepartment;
    
    return matchesSearch && matchesDepartment;
  });

  const handleAddTeacher = async (teacherData: Partial<Teacher>) => {
    try {
      const newTeacherData = {
        name: teacherData.name || '',
        email: teacherData.email || '',
        phone: teacherData.phone || '',
        department: teacherData.department || '',
        subjects: teacherData.subjects || [],
        experience: teacherData.experience || 0,
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150'
      };
      
      // Call the API to add the teacher
      const response = await ApiService.addTeacher(newTeacherData);
      
      // Add the new teacher to the state
      const newTeacher: Teacher = {
        id: response.id || Date.now().toString(),
        ...newTeacherData
      };
      
      setTeachers(prev => [...prev, newTeacher]);
      setIsAddModalOpen(false);
      
      // Show success message
      alert('Teacher added successfully!');
    } catch (error) {
      console.error('Failed to add teacher:', error);
      alert('Failed to add teacher. Please try again.');
    }
  };

  const handleEditTeacher = (teacherData: Teacher) => {
    setTeachers(prev => prev.map(t => t.id === teacherData.id ? teacherData : t));
    setEditingTeacher(null);
  };

  const handleDeleteTeacher = (teacherId: string) => {
    if (confirm('Are you sure you want to remove this teacher?')) {
      setTeachers(prev => prev.filter(t => t.id !== teacherId));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Teacher Directory</h2>
          <p className="text-gray-600 dark:text-gray-300">Manage faculty and staff members</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Add Teacher</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search teachers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Departments</option>
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>

          <div className="text-sm text-gray-600 dark:text-gray-300 flex items-center">
            <BookOpen className="h-4 w-4 mr-2" />
            {filteredTeachers.length} teachers found
          </div>
        </div>
      </div>

      {/* Teachers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTeachers.map((teacher, index) => (
          <motion.div
            key={teacher.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm hover:shadow-md transition-all"
          >
            <div className="text-center mb-4">
              <img
                src={teacher.avatar}
                alt={teacher.name}
                className="w-16 h-16 rounded-full mx-auto mb-3 object-cover"
              />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {teacher.name}
              </h3>
              <p className="text-blue-600 dark:text-blue-400 text-sm">
                {teacher.department}
              </p>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                <Mail className="h-4 w-4" />
                <span className="truncate">{teacher.email}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                <Phone className="h-4 w-4" />
                <span>{teacher.phone}</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300">
                <BookOpen className="h-4 w-4" />
                <span>{teacher.experience} years experience</span>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Subjects:</p>
              <div className="flex flex-wrap gap-1">
                {teacher.subjects.map((subject, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 text-xs rounded-full"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex space-x-2 mt-4">
              <button
                onClick={() => setEditingTeacher(teacher)}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-medium transition-colors"
              >
                Edit
              </button>
              <button
                onClick={() => handleDeleteTeacher(teacher.id)}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg text-sm font-medium transition-colors"
              >
                Remove
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Teacher Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Teacher"
        size="md"
      >
        <TeacherForm
          onSubmit={handleAddTeacher}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>

      {/* Edit Teacher Modal */}
      <Modal
        isOpen={!!editingTeacher}
        onClose={() => setEditingTeacher(null)}
        title="Edit Teacher"
        size="md"
      >
        {editingTeacher && (
          <TeacherForm
            teacher={editingTeacher}
            onSubmit={handleEditTeacher}
            onCancel={() => setEditingTeacher(null)}
          />
        )}
      </Modal>
    </div>
  );
};

interface TeacherFormProps {
  teacher?: Teacher;
  onSubmit: (teacher: any) => void;
  onCancel: () => void;
}

const TeacherForm: React.FC<TeacherFormProps> = ({ teacher, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: teacher?.name || '',
    email: teacher?.email || '',
    phone: teacher?.phone || '',
    department: teacher?.department || '',
    subjects: teacher?.subjects.join(', ') || '',
    experience: teacher?.experience || 0
  });

  const departments = ['Computer Science', 'Mathematics', 'Data Science', 'Physics', 'Chemistry'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const teacherData = {
      ...formData,
      subjects: formData.subjects.split(',').map(s => s.trim()).filter(s => s)
    };
    onSubmit(teacher ? { ...teacher, ...teacherData } : teacherData);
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
          Full Name
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Email Address
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Phone Number
        </label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Department
        </label>
        <select
          name="department"
          value={formData.department}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Select Department</option>
          {departments.map(dept => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Subjects (comma-separated)
        </label>
        <input
          type="text"
          name="subjects"
          value={formData.subjects}
          onChange={handleChange}
          placeholder="e.g., Data Structures, Algorithms, Web Development"
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Years of Experience
        </label>
        <input
          type="number"
          name="experience"
          value={formData.experience}
          onChange={handleChange}
          min="0"
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
        />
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
          {teacher ? 'Update' : 'Add'} Teacher
        </button>
      </div>
    </form>
  );
};

export default TeacherDirectory;