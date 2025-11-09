import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Eye, BarChart3, Users, Calendar, Settings, BookOpen, Home } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { clsx } from 'clsx';

const DashboardSidebar: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();

  const getMenuItems = () => {
    switch (user?.role) {
      case 'admin':
        return [
          { path: `/dashboard/admin`, label: 'Overview', icon: Home },
          { path: `/dashboard/admin`, label: 'Analytics', icon: BarChart3 },
        ];
      case 'teacher':
        return [
          { path: `/dashboard/teacher`, label: 'Overview', icon: Home },
          { path: `/dashboard/teacher`, label: 'Analytics', icon: BarChart3 },
        ];
      case 'student':
        return [
          { path: `/dashboard/student`, label: 'Overview', icon: Home },
          { path: `/dashboard/student`, label: 'Analytics', icon: BarChart3 },
        ];
      case 'employee':
        return [
          { path: `/dashboard/employee`, label: 'Overview', icon: Home },
          { path: `/dashboard/employee`, label: 'Analytics', icon: BarChart3 },
        ];
      default:
        return [
          { path: `/dashboard/${user?.role}`, label: 'Overview', icon: Home }
        ];
    }
  };

  const menuItems = getMenuItems();

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <Link to="/" className="flex items-center space-x-2">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Eye className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-900 dark:text-white">VisionNex</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={clsx(
                  'flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors',
                  location.pathname === item.path
                    ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                )}
              >
                <item.icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3">
          <img
            src={user?.avatar || 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100'}
            alt={user?.name}
            className="h-10 w-10 rounded-full object-cover"
          />
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-gray-900 dark:text-white truncate">
              {user?.name}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 capitalize">
              {user?.role}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default DashboardSidebar;