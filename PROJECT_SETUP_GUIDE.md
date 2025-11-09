# VisionNex - Complete Project Setup and Sharing Guide

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Installation Steps](#installation-steps)
3. [Verification](#verification)
4. [Sharing Methods](#sharing-methods)
5. [Project Structure](#project-structure)
6. [Troubleshooting](#troubleshooting)
7. [Contributing Guidelines](#contributing-guidelines)
8. [Support Information](#support-information)
9. [Quick Reference](#quick-reference)

---

## 🔧 Prerequisites

### System Requirements
- **Operating System**: Windows 10+, macOS 10.15+, or Linux (Ubuntu 18.04+)
- **RAM**: Minimum 4GB, Recommended 8GB+
- **Storage**: At least 2GB free space
- **Network**: Stable internet connection for dependencies

### Required Software

#### Node.js and npm
```bash
# Check if Node.js is installed
node --version  # Should be v18.0.0 or higher
npm --version   # Should be v8.0.0 or higher

# If not installed, download from: https://nodejs.org/
```

#### Git (Optional but recommended)
```bash
# Check Git installation
git --version   # Should be v2.20.0 or higher

# If not installed, download from: https://git-scm.com/
```

#### MongoDB (Optional - for full backend functionality)
```bash
# Check MongoDB installation
mongod --version  # Should be v5.0.0 or higher

# If not installed, download from: https://www.mongodb.com/try/download/community
```

### Browser Requirements
- **Chrome**: Version 90+ (Recommended for camera features)
- **Firefox**: Version 88+
- **Safari**: Version 14+
- **Edge**: Version 90+

---

## 🚀 Installation Steps

### Step 1: Clone or Download Project

#### Option A: Using Git (Recommended)
```bash
# Clone the repository
git clone [YOUR_REPOSITORY_URL]
cd visionnex-attendance

# Or if you have the project URL:
git clone https://github.com/[USERNAME]/visionnex-attendance.git
cd visionnex-attendance
```

#### Option B: Download ZIP
1. Download the project ZIP file
2. Extract to your desired location
3. Open terminal/command prompt in the extracted folder

### Step 2: Install Dependencies

```bash
# Install frontend dependencies
npm install

# Verify installation
npm list --depth=0
```

### Step 3: Environment Configuration

#### Create Environment File
```bash
# Copy the example environment file
cp .env.example .env

# Edit the .env file with your settings
```

#### Sample .env Configuration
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

# CORS Configuration
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
```

### Step 4: Database Setup (Optional)

#### Option A: Using MongoDB (Full functionality)
```bash
# Start MongoDB service
# Windows:
net start MongoDB

# macOS (with Homebrew):
brew services start mongodb-community

# Linux:
sudo systemctl start mongod

# Seed the database with sample data
npm run seed
```

#### Option B: Demo Mode (No database required)
The application includes demo accounts and mock data that work without a database connection.

### Step 5: Start the Application

#### Development Mode (Recommended for testing)
```bash
# Start the development server
npm run dev

# The application will be available at:
# Frontend: http://localhost:5173
# Backend API: http://localhost:3001 (if running)
```

#### Production Mode
```bash
# Build the application
npm run build

# Start production server
npm start
```

---

## ✅ Verification

### Step 1: Check Application Access
1. Open your browser and navigate to `http://localhost:5173`
2. You should see the VisionNex landing page
3. Verify the page loads without errors in the browser console

### Step 2: Test Demo Accounts
Try logging in with these demo accounts:

| Role | Email | Password | Expected Redirect |
|------|-------|----------|-------------------|
| Admin | admin@visionnex.com | demo123 | `/dashboard/admin` |
| Teacher | teacher@visionnex.com | demo123 | `/dashboard/teacher` |
| Student | student@visionnex.com | demo123 | `/dashboard/student` |
| Employee | employee@visionnex.com | demo123 | `/dashboard/employee` |

### Step 3: Test Core Features
1. **Landing Pages**: Navigate through Home, Features, About, Contact
2. **Authentication**: Login and logout functionality
3. **Dashboards**: Role-specific dashboard access
4. **Kiosk Mode**: Visit `/kiosk` for the attendance kiosk interface

### Step 4: Sample Data Verification
After seeding the database, verify these sample records exist:

#### Sample Students (BCA Division 1)
1. **Anamika**
   - Email: anamika@student.edu
   - Roll Number: BCA-26-1-001
   - Course: BCA, Batch: 26, Division: 1

2. **Muskan**
   - Email: muskan@student.edu
   - Roll Number: BCA-26-1-002
   - Course: BCA, Batch: 26, Division: 1

---

## 🌐 Sharing Methods

### Method 1: GitHub Repository Sharing

#### Setup GitHub Repository
```bash
# Initialize Git repository (if not already done)
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit: VisionNex Attendance System"

# Add remote repository
git remote add origin https://github.com/[YOUR_USERNAME]/visionnex-attendance.git

# Push to GitHub
git push -u origin main
```

#### Share Repository
1. Make repository public on GitHub
2. Share the repository URL: `https://github.com/[YOUR_USERNAME]/visionnex-attendance`
3. Include setup instructions in README.md

### Method 2: Live Demo Deployment

#### Deploy to Netlify (Frontend Only)
```bash
# Build the project
npm run build

# Install Netlify CLI
npm install -g netlify-cli

# Deploy to Netlify
netlify deploy --prod --dir=dist
```

#### Deploy to Vercel (Frontend Only)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy to Vercel
vercel --prod
```

#### Deploy to Heroku (Full Stack)
```bash
# Install Heroku CLI
# Download from: https://devcenter.heroku.com/articles/heroku-cli

# Login to Heroku
heroku login

# Create Heroku app
heroku create [YOUR_APP_NAME]

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=[YOUR_JWT_SECRET]
heroku config:set MONGODB_URI=[YOUR_MONGODB_URI]

# Deploy
git push heroku main
```

### Method 3: Local Network Sharing

#### Share on Local Network
```bash
# Find your local IP address
# Windows:
ipconfig

# macOS/Linux:
ifconfig

# Start development server with network access
npm run dev -- --host 0.0.0.0

# Share this URL with others on your network:
# http://[YOUR_LOCAL_IP]:5173
# Example: http://192.168.1.100:5173
```

### Method 4: Temporary Tunneling Services

#### Using ngrok
```bash
# Install ngrok
# Download from: https://ngrok.com/download

# Start your application
npm run dev

# In another terminal, create tunnel
ngrok http 5173

# Share the generated URL (e.g., https://abc123.ngrok.io)
```

#### Using Cloudflare Tunnel
```bash
# Install cloudflared
# Download from: https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/install-and-setup/

# Create tunnel
cloudflared tunnel --url http://localhost:5173
```

---

## 📁 Project Structure

```
visionnex-attendance/
├── 📁 public/                    # Static assets
│   ├── 📄 index.html            # Legacy HTML interface
│   └── 📁 js/                   # Legacy JavaScript files
├── 📁 src/                      # React application source
│   ├── 📁 components/           # Reusable components
│   │   ├── 📁 admin/           # Admin-specific components
│   │   ├── 📁 attendance/      # Attendance marking components
│   │   ├── 📁 auth/            # Authentication components
│   │   ├── 📁 charts/          # Data visualization components
│   │   ├── 📁 dashboard/       # Dashboard components
│   │   ├── 📁 demo/            # Interactive demo components
│   │   ├── 📁 kiosk/           # Kiosk interface components
│   │   ├── 📁 landing/         # Landing page components
│   │   ├── 📁 layouts/         # Layout components
│   │   ├── 📁 student/         # Student-specific components
│   │   ├── 📁 teacher/         # Teacher-specific components
│   │   ├── 📁 testing/         # Testing components
│   │   └── 📁 ui/              # UI utility components
│   ├── 📁 contexts/            # React contexts
│   ├── 📁 hooks/               # Custom React hooks
│   ├── 📁 pages/               # Page components
│   │   ├── 📁 auth/            # Authentication pages
│   │   ├── 📁 dashboard/       # Dashboard pages
│   │   ├── 📁 kiosk/           # Kiosk pages
│   │   ├── 📁 landing/         # Landing pages
│   │   └── 📁 testing/         # Testing pages
│   ├── 📁 services/            # API services
│   ├── 📁 utils/               # Utility functions
│   ├── 📄 App.tsx              # Main application component
│   ├── 📄 main.tsx             # Application entry point
│   └── 📄 index.css            # Global styles
├── 📁 server/                   # Backend server (Node.js/Express)
│   ├── 📁 config/              # Server configuration
│   ├── 📁 middleware/          # Express middleware
│   ├── 📁 models/              # Database models
│   ├── 📁 routes/              # API routes
│   ├── 📁 utils/               # Server utilities
│   ├── 📄 index.js             # Server entry point
│   └── 📄 package.json         # Server dependencies
├── 📁 docs/                     # Documentation
├── 📄 package.json             # Frontend dependencies
├── 📄 vite.config.ts           # Vite configuration
├── 📄 tailwind.config.js       # Tailwind CSS configuration
├── 📄 tsconfig.json            # TypeScript configuration
├── 📄 .env.example             # Environment variables template
└── 📄 README.md                # Project overview
```

---

## 🛠️ Troubleshooting

### Common Issues and Solutions

#### Issue 1: Port Already in Use
```bash
# Error: EADDRINUSE: address already in use :::5173
# Solution: Kill the process or use a different port

# Find process using port 5173
lsof -i :5173  # macOS/Linux
netstat -ano | findstr :5173  # Windows

# Kill the process
kill -9 [PID]  # macOS/Linux
taskkill /PID [PID] /F  # Windows

# Or start on different port
npm run dev -- --port 3000
```

#### Issue 2: Node.js Version Compatibility
```bash
# Error: Node.js version not supported
# Solution: Update Node.js

# Check current version
node --version

# Update using Node Version Manager (nvm)
# Install nvm: https://github.com/nvm-sh/nvm

# Install and use latest LTS
nvm install --lts
nvm use --lts
```

#### Issue 3: Camera Access Denied
```bash
# Error: Camera permission denied in kiosk mode
# Solutions:
# 1. Enable camera permissions in browser settings
# 2. Use HTTPS for production (required for camera access)
# 3. Check browser compatibility
```

#### Issue 4: MongoDB Connection Failed
```bash
# Error: MongoNetworkError: failed to connect to server
# Solutions:

# 1. Start MongoDB service
sudo systemctl start mongod  # Linux
brew services start mongodb-community  # macOS
net start MongoDB  # Windows

# 2. Check MongoDB status
sudo systemctl status mongod  # Linux
brew services list | grep mongo  # macOS

# 3. Use demo mode (no database required)
# The app works with mock data if MongoDB is unavailable
```

#### Issue 5: Build Errors
```bash
# Error: Build failed with TypeScript errors
# Solution: Fix TypeScript issues

# Check for TypeScript errors
npx tsc --noEmit

# Common fixes:
# 1. Update dependencies
npm update

# 2. Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# 3. Clear build cache
rm -rf dist
npm run build
```

### Performance Issues

#### Slow Loading
```bash
# Solutions:
# 1. Enable production build
npm run build
npm run preview

# 2. Check network connectivity
# 3. Clear browser cache
# 4. Disable browser extensions
```

#### Memory Issues
```bash
# Increase Node.js memory limit
export NODE_OPTIONS="--max-old-space-size=4096"
npm run dev
```

---

## 🤝 Contributing Guidelines

### Development Workflow

#### 1. Fork and Clone
```bash
# Fork the repository on GitHub
# Clone your fork
git clone https://github.com/[YOUR_USERNAME]/visionnex-attendance.git
cd visionnex-attendance

# Add upstream remote
git remote add upstream https://github.com/[ORIGINAL_OWNER]/visionnex-attendance.git
```

#### 2. Create Feature Branch
```bash
# Create and switch to feature branch
git checkout -b feature/[FEATURE_NAME]

# Examples:
git checkout -b feature/student-analytics
git checkout -b bugfix/camera-permissions
git checkout -b enhancement/ui-improvements
```

#### 3. Development Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests (if available)
npm test
```

#### 4. Code Standards

##### File Organization
- Keep files under 300 lines
- Use descriptive file names
- Follow the existing folder structure
- Create separate files for each component

##### Naming Conventions
```typescript
// Components: PascalCase
export const StudentDashboard: React.FC = () => {};

// Files: PascalCase for components, camelCase for utilities
StudentDashboard.tsx
apiService.ts

// Variables and functions: camelCase
const userName = 'John Doe';
const fetchUserData = () => {};

// Constants: UPPER_SNAKE_CASE
const API_BASE_URL = 'http://localhost:3001';
```

##### Code Quality
```bash
# Run linting
npm run lint

# Fix auto-fixable issues
npm run lint -- --fix

# Format code
npx prettier --write src/
```

#### 5. Commit and Push
```bash
# Stage changes
git add .

# Commit with descriptive message
git commit -m "feat: add student analytics dashboard

- Add attendance trend charts
- Implement performance metrics
- Add responsive design for mobile"

# Push to your fork
git push origin feature/[FEATURE_NAME]
```

#### 6. Create Pull Request
1. Go to GitHub repository
2. Click "New Pull Request"
3. Select your feature branch
4. Fill out the PR template
5. Request review from maintainers

### Commit Message Format
```
type(scope): description

[optional body]

[optional footer]
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

**Examples:**
```bash
git commit -m "feat(auth): add JWT token refresh mechanism"
git commit -m "fix(kiosk): resolve camera permission issues on Safari"
git commit -m "docs: update API documentation with new endpoints"
```

---

## 📞 Support Information

### Getting Help

#### Documentation
- **Project README**: [README.md](./README.md)
- **API Documentation**: [docs/API_DOCUMENTATION.md](./docs/API_DOCUMENTATION.md)
- **Deployment Guide**: [docs/DEPLOYMENT_GUIDE.md](./docs/DEPLOYMENT_GUIDE.md)

#### Community Support
- **GitHub Issues**: Report bugs and request features
- **Discussions**: Ask questions and share ideas
- **Wiki**: Community-maintained documentation

#### Contact Information
- **Email**: support@visionnex.com
- **Technical Support**: tech@visionnex.com
- **Sales Inquiries**: sales@visionnex.com
- **Phone**: +1 (555) 123-4567

#### Response Times
- **Critical Issues**: 2-4 hours
- **Bug Reports**: 24-48 hours
- **Feature Requests**: 3-5 business days
- **General Inquiries**: 1-2 business days

### Reporting Issues

#### Bug Report Template
```markdown
**Bug Description**
A clear description of what the bug is.

**Steps to Reproduce**
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected Behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment**
- OS: [e.g., Windows 10, macOS 12.0]
- Browser: [e.g., Chrome 96.0]
- Node.js Version: [e.g., 18.0.0]
- Project Version: [e.g., 1.0.0]
```

---

## 📚 Quick Reference

### Essential Commands
```bash
# Development
npm run dev              # Start development server
npm run build           # Build for production
npm run preview         # Preview production build
npm run lint            # Run ESLint
npm test               # Run tests (if available)

# Database
npm run seed           # Seed database with sample data
npm run dev:server     # Start backend server only
npm run dev:full       # Start both frontend and backend

# Deployment
npm run build          # Build for production
npm start             # Start production server
```

### Demo Accounts Quick Access
```bash
# Admin Dashboard
Email: admin@visionnex.com
Password: demo123
URL: http://localhost:5173/dashboard/admin

# Teacher Dashboard  
Email: teacher@visionnex.com
Password: demo123
URL: http://localhost:5173/dashboard/teacher

# Student Dashboard
Email: student@visionnex.com
Password: demo123
URL: http://localhost:5173/dashboard/student

# Employee Dashboard
Email: employee@visionnex.com
Password: demo123
URL: http://localhost:5173/dashboard/employee

# Kiosk Interface
URL: http://localhost:5173/kiosk
```

### Key URLs
```bash
# Development URLs
Frontend: http://localhost:5173
Backend API: http://localhost:3001/api
Health Check: http://localhost:3001/api/health

# Testing
System Tests: http://localhost:5173/test
```

### Sample Database Records

#### Students in BCA Division 1
```javascript
// Anamika
{
  name: "Anamika",
  email: "anamika@student.edu",
  password: "demo123",
  role: "student",
  course: "BCA",
  batch: "26",
  division: "1",
  rollNumber: "BCA-26-1-001",
  avatar: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150"
}

// Muskan
{
  name: "Muskan",
  email: "muskan@student.edu", 
  password: "demo123",
  role: "student",
  course: "BCA",
  batch: "26",
  division: "1", 
  rollNumber: "BCA-26-1-002",
  avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150"
}
```

### Environment Variables Quick Setup
```bash
# Minimal .env for demo mode
NODE_ENV=development
PORT=3001
JWT_SECRET=demo-secret-key-change-in-production

# Full .env for production
MONGODB_URI=mongodb://localhost:27017/visionnex_attendance
JWT_SECRET=your-production-secret-key
NODE_ENV=production
PORT=3001
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100
```

### Browser Developer Tools
```bash
# Open developer tools
# Chrome/Edge: F12 or Ctrl+Shift+I
# Firefox: F12 or Ctrl+Shift+I  
# Safari: Cmd+Option+I

# Check console for errors
# Network tab for API calls
# Application tab for localStorage/sessionStorage
```

### Useful Development Extensions
- **VS Code Extensions**:
  - ES7+ React/Redux/React-Native snippets
  - Tailwind CSS IntelliSense
  - TypeScript Importer
  - Auto Rename Tag
  - Prettier - Code formatter

### Performance Monitoring
```bash
# Check bundle size
npm run build
npx bundlesize

# Analyze bundle
npx vite-bundle-analyzer

# Check for unused dependencies
npx depcheck
```

---

## 🎯 Deployment URLs for Device Access

### Local Network Access
```bash
# After starting the development server with network access:
npm run dev -- --host 0.0.0.0

# Access from any device on your network:
# Replace [YOUR_IP] with your actual IP address
http://[YOUR_IP]:5173

# Find your IP:
# Windows: ipconfig | findstr IPv4
# macOS: ifconfig | grep "inet " | grep -v 127.0.0.1
# Linux: hostname -I
```

### Mobile Device Testing
```bash
# For mobile testing, ensure:
# 1. Both devices are on the same WiFi network
# 2. Firewall allows connections on port 5173
# 3. Use the network IP, not localhost

# Example mobile access URLs:
http://192.168.1.100:5173          # Landing page
http://192.168.1.100:5173/login    # Login page  
http://192.168.1.100:5173/kiosk    # Kiosk interface
```

### Production Deployment URLs
```bash
# After deploying to cloud services:

# Netlify Example:
https://visionnex-attendance.netlify.app

# Vercel Example:  
https://visionnex-attendance.vercel.app

# Heroku Example:
https://your-app-name.herokuapp.com

# Custom Domain Example:
https://demo.visionnex.com
```

### QR Code Generation for Easy Access
```bash
# Generate QR codes for easy mobile access
# Use online QR generators with your deployment URL
# Example: https://qr-code-generator.com

# URLs to convert to QR codes:
# Main App: http://[YOUR_IP]:5173
# Kiosk Mode: http://[YOUR_IP]:5173/kiosk  
# Login: http://[YOUR_IP]:5173/login
```

---

## 🔄 Update and Maintenance

### Keeping Project Updated
```bash
# Pull latest changes
git pull origin main

# Update dependencies
npm update

# Check for security vulnerabilities
npm audit
npm audit fix

# Update major versions (carefully)
npx npm-check-updates -u
npm install
```

### Backup and Recovery
```bash
# Backup database (if using MongoDB)
mongodump --uri="mongodb://localhost:27017/visionnex_attendance" --out=./backup

# Restore database
mongorestore --uri="mongodb://localhost:27017/visionnex_attendance" ./backup/visionnex_attendance

# Backup project files
tar -czf visionnex-backup-$(date +%Y%m%d).tar.gz . --exclude=node_modules --exclude=dist
```

---

**🎉 Congratulations!** You now have a complete setup and sharing guide for the VisionNex Attendance Management System. This guide covers everything from initial setup to production deployment and ongoing maintenance.

For additional help or questions, please refer to the support information section or create an issue in the project repository.