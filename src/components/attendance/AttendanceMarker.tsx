import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Users, Check, Calendar, BookOpen } from 'lucide-react';
import { clsx } from 'clsx';
import ApiService from '../../services/api';

interface Student {
  id: string;
  name: string;
  rollNumber: string;
  present: boolean;
}

interface AttendanceMarkerProps {
  onClose: () => void;
}

const AttendanceMarker: React.FC<AttendanceMarkerProps> = ({ onClose }) => {
  const [selectedCourse, setSelectedCourse] = useState('');
  const [selectedBatch, setSelectedBatch] = useState('');
  const [selectedDivision, setSelectedDivision] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [students, setStudents] = useState<Student[]>([]);
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const courses = ['BCA', 'BTech', 'BSc', 'Data Science'];
  const batches = ['25', '26', '27'];
  const divisions = ['A', 'B', 'C', 'D'];
  const subjects = ['Data Structures', 'Algorithms', 'Web Development', 'Mathematics', 'Database Systems'];

  const loadStudents = async () => {
    setIsLoading(true);
    try {
      const studentsData = await ApiService.getStudentsByClass(selectedCourse, selectedBatch, selectedDivision);
      const formattedStudents = studentsData.map((student: any) => ({
        id: student._id,
        name: student.name,
        rollNumber: student.rollNumber,
        present: true // Default to present
      }));
      setStudents(formattedStudents);
      setStep(2);
    } catch (error) {
      console.error('Failed to load students:', error);
      alert('Failed to load students. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleAttendance = (studentId: string) => {
    setStudents(prev => prev.map(student => 
      student.id === studentId 
        ? { ...student, present: !student.present }
        : student
    ));
  };

  const markAllPresent = () => {
    setStudents(prev => prev.map(student => ({ ...student, present: true })));
  };

  const markAllAbsent = () => {
    setStudents(prev => prev.map(student => ({ ...student, present: false })));
  };

  const saveAttendance = () => {
    setIsLoading(true);
    
    const attendanceData = {
      students: students.map(student => ({
        studentId: student.id,
        status: student.present ? 'present' : 'absent'
      })),
      subject: selectedSubject,
      course: selectedCourse,
      batch: selectedBatch,
      division: selectedDivision,
      timeSlot: {
        startTime: '09:00',
        endTime: '10:30'
      },
      date: new Date().toISOString()
    };

    ApiService.markAttendance(attendanceData)
      .then(() => {
        alert('Attendance saved successfully!');
        onClose();
      })
      .catch((error) => {
        console.error('Failed to save attendance:', error);
        alert('Failed to save attendance. Please try again.');
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden"
        >
          {/* Header */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Mark Attendance</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <X className="h-6 w-6 text-gray-600 dark:text-gray-300" />
            </button>
          </div>

          <div className="p-6 overflow-auto max-h-[calc(90vh-100px)]">
            {step === 1 ? (
              /* Step 1: Course Selection */
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <Calendar className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Select Class Details
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Choose course, batch, and division to load students
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Subject
                    </label>
                    <select
                      value={selectedSubject}
                      onChange={(e) => setSelectedSubject(e.target.value)}
                      className="w-full p-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Subject</option>
                      {subjects.map(subject => (
                        <option key={subject} value={subject}>{subject}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Course
                    </label>
                    <select
                      value={selectedCourse}
                      onChange={(e) => setSelectedCourse(e.target.value)}
                      className="w-full p-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Course</option>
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
                      disabled={!selectedCourse}
                      className="w-full p-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                    >
                      <option value="">Select Batch</option>
                      {batches.map(batch => (
                        <option key={batch} value={batch}>20{batch}</option>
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
                      disabled={!selectedBatch}
                      className="w-full p-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                    >
                      <option value="">Select Division</option>
                      {divisions.map(division => (
                        <option key={division} value={division}>Division {division}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  onClick={loadStudents}
                  disabled={!selectedCourse || !selectedBatch || !selectedDivision || !selectedSubject || isLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      <span>Loading...</span>
                    </>
                  ) : (
                    <span>Load Students</span>
                  )}
                </button>
              </div>
            ) : (
              /* Step 2: Attendance Marking */
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {selectedSubject} - {selectedCourse} Batch {selectedBatch} Division {selectedDivision}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {students.filter(s => s.present).length} of {students.length} present
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={markAllPresent}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      Mark All Present
                    </button>
                    <button
                      onClick={markAllAbsent}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      Mark All Absent
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                  {students.map((student) => (
                    <div
                      key={student.id}
                      className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg flex items-center justify-between"
                    >
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">
                          {student.name}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-300">
                          {student.rollNumber}
                        </div>
                      </div>
                      <button
                        onClick={() => toggleAttendance(student.id)}
                        className={clsx(
                          'p-3 rounded-full transition-all transform hover:scale-105',
                          student.present
                            ? 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400'
                            : 'bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400'
                        )}
                      >
                        <Check className="h-5 w-5" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex space-x-4">
                  <button
                    onClick={() => setStep(1)}
                    disabled={isLoading}
                    className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={saveAttendance}
                    disabled={isLoading}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Saving...</span>
                      </>
                    ) : (
                      <span>Save Attendance</span>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AttendanceMarker;