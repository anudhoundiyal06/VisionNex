import React from 'react';
import { Outlet } from 'react-router-dom';

const KioskLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 overflow-hidden">
      <Outlet />
    </div>
  );
};

export default KioskLayout;