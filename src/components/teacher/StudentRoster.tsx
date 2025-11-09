import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Search, Download, Calendar, TrendingUp, BookOpen, Check, X, BookText } from 'lucide-react';
import ApiService from '../../services/api';

interface Student {
  id: string;
  name: string;
  rollNumber: string;
  email: string;
  attendance: number;
  lastSeen: string;
  avatar: string;
}

const StudentRoster: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showAttendanceMarker, setShowAttendanceMarker] = useState(false);
  const [attendanceStatus, setAttendanceStatus] = useState<{[key: string]: boolean}>({});

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('BCA');
  const [selectedBatch, setSelectedBatch] = useState('26');
  const [selectedDivision, setSelectedDivision] = useState('A');

  const courses = ['BCA', 'BTech', 'BSc'];
  const batches = ['25', '26', '27'];
  const divisions = ['A', 'B', 'C', 'D'];

  // Fetch students when filters change
  useEffect(() => {
    fetchStudents();
  }, [selectedCourse, selectedBatch, selectedDivision]);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await ApiService.getStudentsByClass(
        selectedCourse,
        selectedBatch,
        selectedDivision
      );
      
      // Transform API data to match our Student interface
      const formattedStudents = data.map((student: any) => ({
        id: student._id,
        name: student.name,
        rollNumber: student.rollNumber,
        email: student.email,
        attendance: student.attendance || Math.floor(Math.random() * 15) + 85, // Random attendance if not provided
        lastSeen: student.lastSeen || new Date().toLocaleString(),
        avatar: student.avatar || 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150'
      }));
      
      setStudents(formattedStudents);
    } catch (err) {
      console.error('Failed to fetch students:', err);
      setError('Failed to load students. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAttendance = () => {
    // Initialize all students as present by default
    const initialStatus = {};
    filteredStudents.forEach(student => {
      initialStatus[student.id] = true;
    });
    setAttendanceStatus(initialStatus);
    setShowAttendanceMarker(true);
  };

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const averageAttendance = students.length > 0 
    ? students.reduce((sum, student) => sum + student.attendance, 0) / students.length 
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">My Students</h3>
          <p className="text-gray-600 dark:text-gray-300">Manage and track your students' progress</p>
        </div>
        <button
          onClick={handleMarkAttendance}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center space-x-2"
        >
          <Calendar className="h-5 w-5" />
          <span>Mark Attendance</span>
        </button>
      </div>

      {/* Class Filters */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Course
            </label>
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {courses.map(course => (
                <option key={course} value={course}>{course}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Batch
            </label>
            <select
              value={selectedBatch}
              onChange={(e) => setSelectedBatch(e.target.value)}
              className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {batches.map(batch => (
                <option key={batch} value={batch}>{batch}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Division
            </label>
            <select
              value={selectedDivision}
              onChange={(e) => setSelectedDivision(e.target.value)}
              className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {divisions.map(division => (
                <option key={division} value={division}>{division}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Search
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search by name or roll number"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg pl-10 pr-3 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Class Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm text-center"
        >
          <Users className="h-8 w-8 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{students.length}</div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Total Students</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm text-center"
        >
          <TrendingUp className="h-8 w-8 text-green-600 dark:text-green-400 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{averageAttendance.toFixed(1)}%</div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Avg Attendance</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm text-center"
        >
          <BookOpen className="h-8 w-8 text-purple-600 dark:text-purple-400 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900 dark:text-white">{selectedCourse}</div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Course</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm text-center"
        >
          <Calendar className="h-8 w-8 text-indigo-600 dark:text-indigo-400 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900 dark:text-white">Batch {selectedBatch}</div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Division {selectedDivision}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm text-center"
        >
          <BookOpen className="h-8 w-8 text-orange-600 dark:text-orange-400 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900 dark:text-white">5</div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Classes/Week</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm text-center"
        >
          <BookOpen className="h-8 w-8 text-orange-600 dark:text-orange-400 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900 dark:text-white">78%</div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Syllabus Done</div>
        </motion.div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search students..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>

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

          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center space-x-2">
            <Download className="h-5 w-5" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Students List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Student
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Attendance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Last Seen
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Performance
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-3">
                      <img
                        src={student.avatar}
                        alt={student.name}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {student.name}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {student.rollNumber}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            student.attendance >= 90 ? 'bg-green-500' :
                            student.attendance >= 75 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${student.attendance}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {student.attendance}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                    {student.lastSeen}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      student.attendance >= 90 ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300' :
                      student.attendance >= 75 ? 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-300' :
                      'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-300'
                    }`}>
                      {student.attendance >= 90 ? 'Excellent' :
                       student.attendance >= 75 ? 'Good' : 'Needs Attention'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Student List */}
      {loading ? (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : error ? (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm text-center h-64 flex flex-col justify-center items-center">
          <div className="text-red-500 mb-4">{error}</div>
          <button 
            onClick={fetchStudents}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            Try Again
          </button>
        </div>
      ) : filteredStudents.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm text-center h-64 flex flex-col justify-center items-center">
          <div className="text-gray-500 mb-4">No students found</div>
        </div>
      ) : (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStudents.map((student) => (
              <motion.div
                key={student.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden flex"
              >
                <div className="w-1/4 bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                  <img 
                    src={student.avatar} 
                    alt={student.name} 
                    className="h-20 w-20 object-cover rounded-full"
                  />
                </div>
                <div className="w-3/4 p-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white">{student.name}</h4>
                  <div className="text-sm text-gray-600 dark:text-gray-300">{student.rollNumber}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">{student.email}</div>
                  <div className="mt-2 flex items-center">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">Attendance:</div>
                    <div className="ml-2 text-sm font-medium text-green-600 dark:text-green-400">{student.attendance}%</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Attendance Marker Modal */}
      {showAttendanceMarker && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg max-w-4xl w-full max-h-[90vh] overflow-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Mark Attendance</h3>
                <button 
                  onClick={() => setShowAttendanceMarker(false)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-gray-100"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="mb-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Subject
                    </label>
                    <select
                      className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Data Structures">Data Structures</option>
                      <option value="Web Development">Web Development</option>
                      <option value="Database Systems">Database Systems</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Date
                    </label>
                    <input
                      type="date"
                      defaultValue={new Date().toISOString().split('T')[0]}
                      className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Start Time
                    </label>
                    <input
                      type="time"
                      defaultValue="09:00"
                      className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      End Time
                    </label>
                    <input
                      type="time"
                      defaultValue="10:30"
                      className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                
                <div className="mb-6">
                  <label className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    <BookText className="h-4 w-4 mr-2" />
                    Daily Topic
                  </label>
                  <textarea
                    placeholder="Enter today's topic and key points covered in class..."
                    className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
                  ></textarea>
                </div>
                
                <div className="flex justify-between mb-6">
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    {filteredStudents.length} students in {selectedCourse} Batch {selectedBatch} Division {selectedDivision}
                  </div>
                  <div className="flex space-x-2">
                    <button 
                       onClick={() => {
                         const newStatus = {};
                         filteredStudents.forEach(student => {
                           newStatus[student.id] = true;
                         });
                         setAttendanceStatus(newStatus);
                       }}
                       className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors"
                     >
                       Mark All Present
                     </button>
                     <button 
                       onClick={() => {
                         const newStatus = {};
                         filteredStudents.forEach(student => {
                           newStatus[student.id] = false;
                         });
                         setAttendanceStatus(newStatus);
                       }}
                       className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors"
                     >
                       Mark All Absent
                     </button>
                  </div>
                </div>
                
                <div className="max-h-96 overflow-y-auto border border-gray-200 dark:border-gray-700 rounded-lg">
                  {filteredStudents.map((student) => (
                    <div 
                      key={student.id}
                      className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 last:border-b-0"
                    >
                      <div className="flex items-center">
                        <img 
                          src={student.avatar} 
                          alt={student.name} 
                          className="h-10 w-10 rounded-full mr-4"
                        />
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">{student.name}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-300">{student.rollNumber}</div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                         <button 
                           onClick={() => setAttendanceStatus(prev => ({ ...prev, [student.id]: true }))}
                           className={`${attendanceStatus[student.id] === true ? 'bg-green-500 text-white' : 'bg-green-100 hover:bg-green-200 dark:bg-green-900/20 dark:hover:bg-green-800/30 text-green-600 dark:text-green-400'} p-2 rounded-full transition-colors`}
                         >
                           <Check className="h-5 w-5" />
                         </button>
                         <button 
                           onClick={() => setAttendanceStatus(prev => ({ ...prev, [student.id]: false }))}
                           className={`${attendanceStatus[student.id] === false ? 'bg-red-500 text-white' : 'bg-red-100 hover:bg-red-200 dark:bg-red-900/20 dark:hover:bg-red-800/30 text-red-600 dark:text-red-400'} p-2 rounded-full transition-colors`}
                         >
                           <X className="h-5 w-5" />
                         </button>
                       </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-end space-x-4">
                <button 
                  onClick={() => setShowAttendanceMarker(false)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={async () => {
                    try {
                      const date = new Date().toISOString().split('T')[0];
                      const classId = `${selectedCourse}-${selectedBatch}-${selectedDivision}`;
                      
                      // Get all the students with their attendance status
                      const attendanceRecords = filteredStudents.map(student => ({
                        studentId: student.id,
                        present: attendanceStatus[student.id] === undefined ? true : attendanceStatus[student.id], // Default to present if not set
                        date: date
                      }));
                      
                      // Get the subject from the select element
                      const subjectElement = document.querySelector('select[class*="w-full bg-gray-50"]') as HTMLSelectElement;
                      const subject = subjectElement?.value || selectedCourse;
                      
                      // Call the API to mark attendance
                      const attendanceResponse = await ApiService.markAttendance({
                        classId: classId,
                        date: date,
                        subject: subject,
                        attendanceRecords: attendanceRecords
                      });
                      
                      // Get the daily topic from the textarea
                      const topicElement = document.querySelector('textarea[placeholder="Enter today\'s topic and key points covered in class..."]') as HTMLTextAreaElement;
                      const topicContent = topicElement?.value;
                      
                      // Save the daily topic if content is provided
                      if (topicContent && topicContent.trim() !== '') {
                        await ApiService.addDailyTopic({
                          classId: classId,
                          date: date,
                          topic: topicContent,
                          subject: subject
                        });
                      }
                      
                      // Close the modal and show success message
                      setShowAttendanceMarker(false);
                      alert('Attendance and daily topic saved successfully!');
                      
                      // Refresh the student list to update attendance percentages
                      fetchStudents();
                    } catch (error) {
                      console.error('Error saving attendance and topic:', error);
                      alert('Failed to save. Please try again.');
                    }
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Save Attendance
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentRoster;