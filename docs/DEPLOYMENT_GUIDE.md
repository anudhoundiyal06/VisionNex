# VisionNex Deployment Guide

## Prerequisites
- Node.js 18+ installed
- MongoDB database (local or cloud)
- Git for version control

## Local Development Setup

### 1. Clone and Install Dependencies
```bash
git clone <repository-url>
cd visionnex-attendance
npm install
```

### 2. Environment Configuration
Create a `.env` file in the root directory:
```env
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/visionnex_attendance
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d

# Server Configuration
PORT=3001
NODE_ENV=development

# Face Recognition API
FACE_API_ENDPOINT=http://localhost:3001/api/face-recognition
FACE_API_KEY=demo-api-key

# File Upload Configuration
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads

# Security Configuration
BCRYPT_ROUNDS=12
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100
```

### 3. Database Setup
```bash
# Start MongoDB (if running locally)
mongod

# Seed the database with demo data
npm run seed
```

### 4. Start Development Servers
```bash
# Start both frontend and backend
npm run dev:full

# Or start separately:
npm run dev:server  # Backend on port 3001
npm run dev         # Frontend on port 5173
```

## Production Deployment

### 1. Environment Variables
Set the following environment variables in your production environment:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/visionnex_attendance
JWT_SECRET=your-production-jwt-secret-key
NODE_ENV=production
PORT=3001
```

### 2. Build Application
```bash
npm run build
```

### 3. Start Production Server
```bash
npm start
```

## Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (admin|teacher|student|employee),
  avatar: String,
  
  // Student fields
  course: String,
  batch: String,
  division: String,
  rollNumber: String (unique),
  
  // Teacher/Employee fields
  department: String,
  subjects: [String],
  experience: Number,
  
  // Face recognition
  faceEncoding: [Number],
  faceImages: [{
    url: String,
    uploadDate: Date
  }],
  
  // Metadata
  isActive: Boolean,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Attendance Collection
```javascript
{
  _id: ObjectId,
  student: ObjectId (ref: User),
  teacher: ObjectId (ref: User),
  subject: String,
  course: String,
  batch: String,
  division: String,
  date: Date,
  timeSlot: {
    startTime: String,
    endTime: String
  },
  status: String (present|absent|late|excused),
  markedBy: String (teacher|ai|kiosk|admin),
  markedAt: Date,
  recognitionData: {
    confidence: Number,
    processingTime: Number,
    imageUrl: String,
    algorithm: String
  },
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Daily Topics Collection
```javascript
{
  _id: ObjectId,
  teacher: ObjectId (ref: User),
  subject: String,
  course: String,
  batch: String,
  division: String,
  date: Date,
  topic: String,
  description: String,
  objectives: [String],
  homework: {
    assigned: Boolean,
    description: String,
    dueDate: Date
  },
  syllabusProgress: {
    percentage: Number,
    unit: String,
    chapter: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

## API Testing

### Health Check
```bash
curl http://localhost:3001/api/health
```

### User Registration
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "test123",
    "role": "student",
    "course": "BCA",
    "batch": "26",
    "division": "A"
  }'
```

### Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@visionnex.com",
    "password": "demo123"
  }'
```

## Security Considerations

### Production Security Checklist
- [ ] Change default JWT secret
- [ ] Use HTTPS in production
- [ ] Set up proper CORS origins
- [ ] Configure rate limiting
- [ ] Set up MongoDB authentication
- [ ] Use environment variables for secrets
- [ ] Enable MongoDB SSL/TLS
- [ ] Set up proper logging
- [ ] Configure firewall rules
- [ ] Regular security updates

### Face Recognition Security
- Face encodings are stored as numerical arrays (not images)
- Original images are deleted after processing
- Recognition confidence thresholds prevent false positives
- Liveness detection prevents photo spoofing

## Monitoring and Logging

### Health Monitoring
- `/api/health` endpoint for uptime monitoring
- Database connection status
- Memory and CPU usage tracking

### Error Logging
- All errors logged with timestamps
- User actions tracked for audit
- Failed login attempts monitored

## Backup and Recovery

### Database Backup
```bash
mongodump --uri="mongodb://localhost:27017/visionnex_attendance" --out=./backup
```

### Database Restore
```bash
mongorestore --uri="mongodb://localhost:27017/visionnex_attendance" ./backup/visionnex_attendance
```

## Performance Optimization

### Database Indexes
- User email (unique)
- Attendance by student and date
- Attendance by teacher and date
- Course, batch, division combinations

### Caching Strategy
- JWT tokens cached client-side
- Dashboard statistics cached for 5 minutes
- Face encodings cached in memory

## Troubleshooting

### Common Issues

1. **MongoDB Connection Failed**
   - Check MongoDB service is running
   - Verify connection string
   - Check network connectivity

2. **Face Recognition Not Working**
   - Verify camera permissions
   - Check file upload limits
   - Ensure proper image format

3. **Authentication Issues**
   - Verify JWT secret configuration
   - Check token expiration
   - Validate user permissions

### Debug Mode
Set `NODE_ENV=development` for detailed error messages and logging.

## Support
For technical support, contact: support@visionnex.com