export const generateAttendanceData = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return days.map(day => ({
    name: day,
    attendance: Math.floor(Math.random() * 20) + 80, // 80-100%
    target: 90
  }));
};

export const generateEnrollmentData = () => [
  { name: 'BCA', value: 1250, color: '#3B82F6' },
  { name: 'BTech', value: 980, color: '#10B981' },
  { name: 'BSc', value: 420, color: '#F59E0B' },
  { name: 'Data Science', value: 197, color: '#8B5CF6' }
];

export const generateStudentList = (course: string, batch: string, division: string) => {
  const names = [
    'Alice Cooper', 'Bob Wilson', 'Charlie Brown', 'Diana Prince', 'Edward Stone',
    'Fiona Green', 'George Lucas', 'Hannah White', 'Ian Parker', 'Julia Roberts',
    'Kevin Hart', 'Lisa Simpson', 'Mike Johnson', 'Nancy Drew', 'Oliver Twist'
  ];
  
  return names.slice(0, Math.floor(Math.random() * 10) + 8).map((name, index) => ({
    id: `${course}-${batch}-${division}-${String(index + 1).padStart(3, '0')}`,
    name,
    rollNumber: `${course}-${batch}-${division}-${String(index + 1).padStart(3, '0')}`,
    present: Math.random() > 0.2 // 80% chance of being present
  }));
};

export const generateRecentActivity = () => [
  { action: 'New student enrolled', course: 'BCA Batch 26', time: '2 minutes ago' },
  { action: 'Attendance marked', course: 'BTech Division A', time: '5 minutes ago' },
  { action: 'Teacher added', course: 'Data Science Dept', time: '15 minutes ago' },
  { action: 'Schedule updated', course: 'Mathematics Division B', time: '1 hour ago' },
  { action: 'System backup completed', course: 'All Departments', time: '2 hours ago' }
];