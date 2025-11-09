import React from 'react';
import { Outlet } from 'react-router-dom';
import LandingHeader from '../landing/LandingHeader';
import LandingFooter from '../landing/LandingFooter';

const LandingLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
      <LandingHeader />
      <main>
        <Outlet />
      </main>
      <LandingFooter />
    </div>
  );
};

export default LandingLayout;