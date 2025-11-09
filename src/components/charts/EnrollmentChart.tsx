import React from 'react';
import { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import ApiService from '../../services/api';

const EnrollmentChart: React.FC = () => {
  const [data, setData] = useState([
    { name: 'BCA', value: 1250, color: '#3B82F6' },
    { name: 'BTech', value: 980, color: '#10B981' },
    { name: 'BSc', value: 420, color: '#F59E0B' },
    { name: 'Data Science', value: 197, color: '#8B5CF6' },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchEnrollmentData = async () => {
      setIsLoading(true);
      try {
        const enrollmentData = await ApiService.getEnrollmentDistribution();
        if (enrollmentData && enrollmentData.length > 0) {
          setData(enrollmentData);
        }
      } catch (error) {
        console.error('Failed to fetch enrollment data:', error);
        // Keep default mock data on error
      } finally {
        setIsLoading(false);
      }
    };

    fetchEnrollmentData();
  }, []);

  if (isLoading) {
    return (
      <div className="h-[300px] flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={100}
          dataKey="value"
          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip 
          contentStyle={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            border: 'none',
            borderRadius: '8px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
          }}
        />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default EnrollmentChart;