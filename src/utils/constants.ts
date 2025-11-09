export const DEMO_CREDENTIALS = {
  admin: { email: 'admin@visionnex.com', password: 'demo123' },
  teacher: { email: 'teacher@visionnex.com', password: 'demo123' },
  student: { email: 'student@visionnex.com', password: 'demo123' },
  employee: { email: 'employee@visionnex.com', password: 'demo123' }
};

export const ROUTES = {
  LANDING: {
    HOME: '/',
    FEATURES: '/features',
    ABOUT: '/about',
    CONTACT: '/contact'
  },
  AUTH: {
    LOGIN: '/login'
  },
  DASHBOARD: {
    ADMIN: '/dashboard/admin',
    TEACHER: '/dashboard/teacher',
    STUDENT: '/dashboard/student',
    EMPLOYEE: '/dashboard/employee'
  },
  KIOSK: '/kiosk'
};

export const THEME_COLORS = {
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8'
  },
  secondary: {
    50: '#f0fdfa',
    100: '#ccfbf1',
    500: '#14b8a6',
    600: '#0d9488',
    700: '#0f766e'
  }
};