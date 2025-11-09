# VisionNex API Documentation

## Overview
The VisionNex API provides comprehensive endpoints for managing attendance, users, face recognition, and analytics in educational institutions.

## Base URL
```
Development: http://localhost:3001/api
Production: https://your-domain.com/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Endpoints

### Authentication

#### POST /auth/register
Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student|teacher|admin|employee",
  "course": "BCA", // Required for students
  "batch": "26", // Required for students
  "division": "A", // Required for students
  "department": "Computer Science", // Required for teachers/employees
  "subjects": ["Data Structures", "Algorithms"], // Optional for teachers
  "experience": 5 // Optional for teachers
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": { /* user object */ },
    "token": "jwt-token"
  }
}
```

#### POST /auth/login
Authenticate user and get access token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": { /* user object */ },
    "token": "jwt-token"
  }
}
```

#### GET /auth/verify
Verify JWT token validity.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": { /* user object */ }
  }
}
```

### User Management

#### GET /users
Get all users (Admin only).

**Query Parameters:**
- `role`: Filter by user role
- `course`: Filter by course
- `batch`: Filter by batch
- `division`: Filter by division
- `search`: Search by name, email, or roll number
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 50)

#### GET /users/:id
Get user by ID.

#### PUT /users/:id
Update user information.

#### DELETE /users/:id
Delete user (Admin only).

#### GET /users/students/by-class
Get students by class details.

**Query Parameters:**
- `course`: Course name
- `batch`: Batch number
- `division`: Division letter

### Attendance Management

#### POST /attendance/mark
Mark attendance for students.

**Request Body:**
```json
{
  "students": [
    {
      "studentId": "user-id",
      "status": "present|absent|late|excused"
    }
  ],
  "subject": "Data Structures",
  "course": "BCA",
  "batch": "26",
  "division": "A",
  "timeSlot": {
    "startTime": "09:00",
    "endTime": "10:30"
  },
  "date": "2025-01-21T00:00:00.000Z",
  "notes": "Optional notes"
}
```

#### GET /attendance/records
Get attendance records with filtering.

**Query Parameters:**
- `course`: Filter by course
- `batch`: Filter by batch
- `division`: Filter by division
- `subject`: Filter by subject
- `startDate`: Start date filter
- `endDate`: End date filter
- `studentId`: Filter by student ID

#### GET /attendance/stats
Get attendance statistics.

#### POST /attendance/daily-topic
Add daily topic (Teachers only).

**Request Body:**
```json
{
  "subject": "Data Structures",
  "course": "BCA",
  "batch": "26",
  "division": "A",
  "topic": "Introduction to Arrays",
  "description": "Detailed description",
  "objectives": ["Understand arrays", "Implement operations"],
  "homework": {
    "assigned": true,
    "description": "Practice problems",
    "dueDate": "2025-01-25"
  },
  "syllabusProgress": {
    "percentage": 25,
    "unit": "Unit 1",
    "chapter": "Chapter 2"
  }
}
```

#### GET /attendance/daily-topics
Get daily topics with filtering.

### Face Recognition

#### POST /face-recognition/register-face
Register face encoding for user.

**Request:**
- Multipart form data with `faceImage` file

#### POST /face-recognition/recognize
Recognize face and mark attendance.

**Request:**
- Multipart form data with `faceImage` file
- Form fields: `subject`, `course`, `batch`, `division`, `timeSlot`

#### GET /face-recognition/status/:userId
Get face registration status for user.

### Analytics

#### GET /analytics/dashboard-stats
Get dashboard statistics based on user role.

#### GET /analytics/attendance-trends
Get attendance trends over time.

**Query Parameters:**
- `period`: Time period (7d, 30d, 90d)
- `course`: Filter by course
- `batch`: Filter by batch
- `division`: Filter by division

#### GET /analytics/enrollment-distribution
Get enrollment distribution by course (Admin only).

#### GET /analytics/recent-activity
Get recent system activity.

**Query Parameters:**
- `limit`: Number of activities to return (default: 10)

## Error Responses

All endpoints return errors in this format:
```json
{
  "success": false,
  "message": "Error description",
  "errors": [ /* validation errors if applicable */ ]
}
```

## Status Codes
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `403`: Forbidden
- `404`: Not Found
- `500`: Internal Server Error

## Rate Limiting
API requests are limited to 100 requests per 15-minute window per IP address.

## File Uploads
- Maximum file size: 5MB
- Supported formats: JPEG, JPG, PNG, GIF
- Files are stored in `/uploads` directory

## Testing
Use the `/test` route in the frontend to run comprehensive system tests.

## Demo Accounts
```
Admin: admin@visionnex.com / demo123
Teacher: teacher@visionnex.com / demo123
Student: student@visionnex.com / demo123
Employee: employee@visionnex.com / demo123
```