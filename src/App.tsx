import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import LandingLayout from './components/layouts/LandingLayout';
import DashboardLayout from './components/layouts/DashboardLayout';
import KioskLayout from './components/layouts/KioskLayout';
import HomePage from './pages/landing/HomePage';
import FeaturesPage from './pages/landing/FeaturesPage';
import AboutPage from './pages/landing/AboutPage';
import ContactPage from './pages/landing/ContactPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import AdminDashboard from './pages/dashboard/AdminDashboard';
import TeacherDashboard from './pages/dashboard/TeacherDashboard';
import StudentDashboard from './pages/dashboard/StudentDashboard';
import EmployeeDashboard from './pages/dashboard/EmployeeDashboard';
import KioskPage from './pages/kiosk/KioskPage';
import ProtectedRoute from './components/auth/ProtectedRoute';
import TestPage from './pages/testing/TestPage';
import './index.css';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            {/* Landing Pages */}
            <Route path="/" element={<LandingLayout />}>
              <Route index element={<HomePage />} />
              <Route path="features" element={<FeaturesPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="contact" element={<ContactPage />} />
            </Route>

            {/* Authentication */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Dashboard Routes */}
            <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
              <Route path="admin" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
              <Route path="teacher" element={<ProtectedRoute role="teacher"><TeacherDashboard /></ProtectedRoute>} />
              <Route path="student" element={<ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>} />
              <Route path="employee" element={<ProtectedRoute role="employee"><EmployeeDashboard /></ProtectedRoute>} />
            </Route>

            {/* Kiosk Module */}
            <Route path="/kiosk" element={<KioskLayout />}>
              <Route index element={<KioskPage />} />
            </Route>

            {/* Testing Route */}
            <Route path="/test" element={<TestPage />} />

            {/* Fallback route */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;