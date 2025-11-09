import React from 'react';
import TestSuite from '../../components/testing/TestSuite';

const TestPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <TestSuite />
    </div>
  );
};

export default TestPage;