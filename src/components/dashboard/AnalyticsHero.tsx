import React from 'react';
import { motion } from 'framer-motion';
import dashboardAnalyticsHero from '../../assets/dashboard-analytics-hero.svg';

interface AnalyticsHeroProps {
  userRole?: string;
}

const AnalyticsHero: React.FC<AnalyticsHeroProps> = ({ userRole = 'AI' }) => {
  return (
    <motion.div
      className="relative bg-white dark:bg-gray-800 rounded-xl shadow-xl overflow-hidden"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Image */}
      <div className="relative">
        <img 
          src={dashboardAnalyticsHero} 
          alt="AI Analytics Dashboard" 
          className="w-full h-auto"
        />
        
        {/* Overlay with user role information */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-600/80 to-transparent p-6 text-white">
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 p-2 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-lg">{userRole} User Dashboard</h3>
              <p className="text-sm text-white/80">Advanced analytics and insights</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Feature highlights */}
      <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="font-bold text-blue-600 dark:text-blue-400 text-xl">99.5%</div>
            <div className="text-xs text-gray-600 dark:text-gray-300">Recognition Accuracy</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-indigo-600 dark:text-indigo-400 text-xl">Real-time</div>
            <div className="text-xs text-gray-600 dark:text-gray-300">Data Processing</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-purple-600 dark:text-purple-400 text-xl">AI-Powered</div>
            <div className="text-xs text-gray-600 dark:text-gray-300">Insights & Predictions</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default AnalyticsHero;