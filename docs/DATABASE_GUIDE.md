# VisionNex Database Documentation

## Database Access and Management

This document provides instructions for working with the VisionNex database, including viewing, adding, and visualizing data.

## 1. Steps to View the Database

### Option 1: MongoDB Compass (Recommended for GUI)

1. **Install MongoDB Compass**:
   - Download and install [MongoDB Compass](https://www.mongodb.com/try/download/compass) for your operating system

2. **Connect to the Database**:
   - Launch MongoDB Compass
   - Use the connection string from your `.env` file (MONGODB_URI)
   - Default local connection: `mongodb://localhost:27017/visionnex_attendance`

3. **Browse Collections**:
   - Navigate through the database collections:
     - `users`: Contains all user accounts (admin, teachers, students, employees)
     - `attendances`: Contains attendance records
     - `dailytopics`: Contains lecture topics and materials
     - `faceregistrations`: Contains face recognition data
     - `kiosksessions`: Contains kiosk usage logs

### Option 2: MongoDB Shell (Command Line)

1. **Connect to MongoDB**:
   ```bash
   mongosh "mongodb://localhost:27017/visionnex_attendance"
   ```

2. **View Collections**:
   ```javascript
   show collections
   ```

3. **Query Data**:
   ```javascript
   // View all users
   db.users.find()
   
   // View all attendance records
   db.attendances.find()
   
   // View all daily topics
   db.dailytopics.find()
   ```

## 2. Instructions for Adding Data to the Database

### Option 1: Using the Application Interface (Recommended)

#### Adding Students/Teachers (Admin Only)

1. Log in as an admin (default: admin@visionnex.com / demo123)
2. Navigate to the Admin Dashboard
3. Select "User Management"
4. Click "Add New User"
5. Fill in the required information and submit

#### Recording Attendance (Teachers)

1. Log in as a teacher (default: teacher@visionnex.com / demo123)
2. Navigate to the Teacher Dashboard
3. Select "Attendance Management"
4. Choose the course, batch, and division
5. Mark attendance for students

#### Adding Daily Topics (Teachers)

1. Log in as a teacher
2. Navigate to the Teacher Dashboard
3. Select "Daily Topics"
4. Click "Add New Topic"
5. Fill in the subject, topic, description, and other details

### Option 2: Using the API

#### Adding Users

```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Student",
    "email": "student@example.com",
    "password": "password123",
    "role": "student",
    "course": "BCA",
    "batch": "26",
    "division": "A"
  }'
```

#### Recording Attendance

```bash
curl -X POST http://localhost:3001/api/attendance \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "student": "student_id",
    "subject": "Data Structures",
    "course": "BCA",
    "batch": "26",
    "division": "A",
    "status": "present",
    "timeSlot": {
      "startTime": "10:00",
      "endTime": "11:00"
    }
  }'
```

#### Adding Daily Topics

```bash
curl -X POST http://localhost:3001/api/topics \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "subject": "Data Structures",
    "course": "BCA",
    "batch": "26",
    "division": "A",
    "topic": "Binary Trees",
    "description": "Introduction to binary trees and their operations"
  }'
```

## 3. How to Ensure Data is Visible in Dashboard Charts

1. **Data Requirements for Charts**:
   - Attendance data must include: student, date, status, subject
   - Daily topics must include: subject, date, topic
   - All required fields in the database models must be filled

2. **Data Consistency**:
   - Ensure consistent naming for courses, batches, divisions, and subjects
   - Use the same format for dates (YYYY-MM-DD)
   - Use valid status values for attendance: 'present', 'absent', 'late', 'excused'

3. **Refresh Dashboard**:
   - Charts automatically update when new data is added
   - If charts don't update, refresh the page or log out and log back in
   - For real-time updates, ensure the WebSocket connection is active

4. **Troubleshooting**:
   - If data doesn't appear in charts, check the browser console for errors
   - Verify that the data was successfully saved to the database
   - Ensure the user has permission to view the data

## 4. Procedures for Teachers or Admins to Access and View Data

### For Teachers

1. **Accessing the Teacher Dashboard**:
   - Log in with teacher credentials (default: teacher@visionnex.com / demo123)
   - Navigate to the Teacher Dashboard

2. **Viewing Attendance Data**:
   - Select "Attendance Reports" from the sidebar
   - Filter by course, batch, division, and date range
   - View attendance statistics and individual student records
   - Export reports as CSV or PDF

3. **Viewing Daily Topics**:
   - Select "Daily Topics" from the sidebar
   - Filter by subject and date range
   - View topic details and associated resources

4. **Student Performance**:
   - Select "Student Performance" from the sidebar
   - View attendance trends and statistics by student
   - Identify students with attendance issues

### For Administrators

1. **Accessing the Admin Dashboard**:
   - Log in with admin credentials (default: admin@visionnex.com / demo123)
   - Navigate to the Admin Dashboard

2. **Viewing System-wide Data**:
   - The dashboard home shows overall statistics
   - View attendance rates across all courses
   - Monitor system usage and face recognition statistics

3. **Detailed Reports**:
   - Select "Reports" from the sidebar
   - Generate comprehensive reports by department, course, or teacher
   - Filter by date range and export as needed

4. **User Management**:
   - Select "User Management" from the sidebar
   - View and manage all users in the system
   - Reset passwords or deactivate accounts as needed

## Troubleshooting Common Issues

### Camera Feed Not Visible

If the camera feed is not visible in kiosk mode:

1. Check browser permissions for camera access
2. Ensure no other application is using the camera
3. Try using a different browser (Chrome recommended)
4. Check if the camera is properly connected and functioning

### Attendance Marking Not Working

If attendance marking functionality is not working:

1. Ensure the user's face is properly registered in the system
2. Check network connectivity to the server
3. Verify that the kiosk session is properly initialized
4. Check server logs for any API errors

### Registration Failures

If registration attempts fail:

1. Ensure good lighting conditions for face capture
2. Position face properly within the frame
3. Check if the user already exists in the system
4. Verify network connectivity to the server