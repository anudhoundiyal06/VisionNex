# VisionNex - Enterprise AI-Powered Attendance & Analytics Platform

A comprehensive attendance management system with AI-powered face recognition, real-time analytics, and role-based dashboards.

## 🚀 Features

### Landing Pages
- **Dark/Light Mode**: Superhuman.com inspired dark mode with glassmorphism effects
- **Responsive Design**: Mobile-first approach with seamless scaling
- **Interactive Elements**: Smooth animations and micro-interactions
- **Professional Layout**: Clean, modern design with premium aesthetics

### Dashboard System
- **Admin Dashboard**: Complete institution management with analytics
- **Teacher Dashboard**: Class management and attendance marking
- **Student Dashboard**: Personal attendance tracking and schedules
- **Employee Dashboard**: Staff attendance and performance metrics

### Kiosk Module
- **Face Recognition**: Simulated AI-powered attendance marking
- **Touch Interface**: Intuitive kiosk experience with large touch targets
- **Real-time Feedback**: Immediate visual confirmation and status updates
- **Auto-reset**: Automatic return to idle state after successful recognition

### Key Capabilities
- Role-based access control with JWT authentication
- Interactive charts and analytics with drill-down capabilities
- Responsive design optimized for all devices
- Professional UI/UX with smooth animations
- Comprehensive mock data for realistic testing

## 🎯 Demo Accounts

| Role | Email | Password | Access Level |
|------|-------|----------|--------------|
| Admin | admin@visionnex.com | demo123 | Full system access |
| Teacher | teacher@visionnex.com | demo123 | Class management |
| Student | student@visionnex.com | demo123 | Personal dashboard |
| Employee | employee@visionnex.com | demo123 | Staff portal |

## 🛠️ Technical Stack

- **Frontend**: React 18 + TypeScript + Tailwind CSS
- **Animations**: Framer Motion for smooth transitions
- **Charts**: Recharts for interactive data visualization
- **Routing**: React Router with protected routes
- **State Management**: React Context API
- **Icons**: Lucide React
- **Styling**: Tailwind CSS with dark mode support

## 🚀 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Access the Application**
   - Landing Page: `http://localhost:5173`
   - Login: `http://localhost:5173/login`
   - Kiosk: `http://localhost:5173/kiosk`

## 📱 Navigation Structure

### Landing Site
- **Home** (`/`): Hero section with AI demo and feature highlights
- **Features** (`/features`): Interactive showcase of AI capabilities
- **About Us** (`/about`): Company story and team profiles
- **Contact** (`/contact`): Contact form and office information

### Dashboards
- **Admin** (`/dashboard/admin`): Complete system overview and management
- **Teacher** (`/dashboard/teacher`): Class management and attendance marking
- **Student** (`/dashboard/student`): Personal attendance and academic progress
- **Employee** (`/dashboard/employee`): Staff attendance and performance

### Kiosk System
- **Kiosk** (`/kiosk`): Touch-friendly attendance marking interface

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3B82F6) - Trust and technology
- **Secondary**: Teal (#14B8A6) - Growth and innovation
- **Accent**: Orange (#F97316) - Energy and action
- **Success**: Green (#10B981) - Positive actions
- **Warning**: Yellow (#F59E0B) - Caution states
- **Error**: Red (#EF4444) - Error states

### Typography
- **Headings**: Inter font family with 120% line height
- **Body**: Inter font family with 150% line height
- **Weight Scale**: Regular (400), Medium (500), Bold (700)

### Spacing
- **System**: 8px base unit (0.5rem increments)
- **Breakpoints**: Mobile (<768px), Tablet (768-1024px), Desktop (>1024px)

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Role-based Access**: Granular permission control
- **Protected Routes**: Automatic redirection based on user role
- **Data Validation**: Client-side form validation
- **Session Management**: Automatic token refresh and logout

## 📊 Analytics & Reporting

### Admin Analytics
- Student enrollment distribution (pie charts)
- Weekly attendance trends (line graphs)
- Department-wise performance metrics
- Real-time activity feed

### Teacher Analytics
- Class attendance rates
- Student performance tracking
- Schedule optimization insights
- Teaching effectiveness metrics

### Student Analytics
- Personal attendance trends
- Subject-wise performance
- Comparative analysis with peers
- Academic progress tracking

## 🖥️ Kiosk Implementation

### State Machine
```
Idle → Camera Activation → Face Detection → Recognition → Confirmation → Auto-Reset
```

### Features
- **Face Detection**: Real-time face detection in camera feed
- **Recognition Simulation**: Mock AI recognition with realistic delays
- **Attendance Logging**: Automatic attendance marking with timestamp
- **Visual Feedback**: Immediate confirmation with user details
- **Auto-reset**: 10-second countdown to idle state

### Error Handling
- Camera permission denied
- No face detected
- Multiple faces in frame
- Network connectivity issues
- Recognition failures

## 🔧 Customization

### Theming
The application supports full dark/light mode theming with:
- System preference detection
- Manual toggle controls
- Persistent theme selection
- Smooth transitions between modes

### Responsive Design
- **Mobile**: Optimized touch interfaces with large targets
- **Tablet**: Balanced layout with improved spacing
- **Desktop**: Full-featured interface with multi-column layouts
- **Kiosk**: Large, touch-friendly controls for standalone use

## 📈 Performance

- **Load Time**: < 3 seconds initial load
- **Recognition Speed**: < 5 seconds for face recognition simulation
- **Chart Rendering**: Optimized with lazy loading
- **Bundle Size**: Optimized with code splitting and tree shaking

## 🛡️ Browser Support

- **Chrome**: 90+ (Recommended)
- **Firefox**: 88+
- **Safari**: 14+
- **Edge**: 90+

## 📱 Mobile Support

- **iOS**: Safari 14+, Chrome 90+
- **Android**: Chrome 90+, Firefox 88+
- **PWA Ready**: Service worker and manifest included

## 🎯 Future Enhancements

- Real AI integration with computer vision APIs
- Database integration with Supabase
- Push notifications for attendance alerts
- Mobile app with React Native
- Advanced reporting and export features
- Multi-language support
- Integration with existing HR systems

---

**VisionNex** - Transforming attendance management with AI-powered intelligence.