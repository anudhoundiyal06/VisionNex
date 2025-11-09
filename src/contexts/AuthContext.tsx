import React, { createContext, useContext, useState, useEffect } from 'react';
import ApiService from '../services/api';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'teacher' | 'student' | 'employee';
  avatar?: string;
  course?: string;
  batch?: string;
  division?: string;
  department?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Demo accounts
const DEMO_ACCOUNTS: User[] = [
  {
    id: '1',
    email: 'admin@visionnex.com',
    name: 'Dr. Sarah Wilson',
    role: 'admin',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
    department: 'Administration'
  },
  {
    id: '2',
    email: 'teacher@visionnex.com',
    name: 'Prof. Michael Chen',
    role: 'teacher',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    department: 'Computer Science',
    course: 'BCA'
  },
  {
    id: '3',
    email: 'student@visionnex.com',
    name: 'Alex Johnson',
    role: 'student',
    avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150',
    course: 'BCA',
    batch: '26',
    division: 'A'
  },
  {
    id: '4',
    email: 'employee@visionnex.com',
    name: 'Emma Davis',
    role: 'employee',
    avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150',
    department: 'Operations'
  }
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      const token = localStorage.getItem('auth-token');
      
      if (token) {
        try {
          const userData = await ApiService.verifyToken();
          setUser(userData.user);
        } catch (error) {
          console.error('Token verification failed:', error);
          localStorage.removeItem('auth-token');
          localStorage.removeItem('user-data');
        }
      }
      setIsLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    try {
      // First try API login
      try {
        const response = await ApiService.login(email, password);
        localStorage.setItem('auth-token', response.token);
        localStorage.setItem('user-data', JSON.stringify(response.user));
        setUser(response.user);
        setIsLoading(false);
        return true;
      } catch (apiError) {
        // Fallback to demo accounts if API fails
        const demoUser = DEMO_ACCOUNTS.find(account => 
          account.email === email && password === 'demo123'
        );
        
        if (demoUser) {
          // Generate a mock token for demo
          const mockToken = `demo-token-${Date.now()}`;
          localStorage.setItem('auth-token', mockToken);
          localStorage.setItem('user-data', JSON.stringify(demoUser));
          setUser(demoUser);
          setIsLoading(false);
          return true;
        }
        
        throw apiError;
      }
    } catch (error) {
      console.error('Login failed:', error);
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('auth-token');
    localStorage.removeItem('user-data');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};