import React from 'react';
import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import ApiService from '../../services/api';

const AttendanceChart: React.FC = () => {
  const [data, setData] = useState([
    { name: 'Mon', attendance: 95, target: 90 },
    { name: 'Tue', attendance: 92, target: 90 },
    { name: 'Wed', attendance: 89, target: 90 },
    { name: 'Thu', attendance: 94, target: 90 },
    { name: 'Fri', attendance: 97, target: 90 },
    { name: 'Sat', attendance: 85, target: 90 },
    { name: 'Sun', attendance: 88, target: 90 },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchAttendanceTrends = async () => {
      setIsLoading(true);
      try {
        const trends = await ApiService.getAttendanceTrends({ period: '7d' });
        
        if (trends && trends.length > 0) {
          const formattedData = trends.map((trend: any, index: number) => ({
            name: new Date(trend.date).toLocaleDateString('en-US', { weekday: 'short' }),
            attendance: Math.round(trend.attendanceRate),
            target: 90
          }));
          setData(formattedData);
        }
      } catch (error) {
        console.error('Failed to fetch attendance trends:', error);
        // Keep default mock data on error
      } finally {
        setIsLoading(false);
      }
    };

    fetchAttendanceTrends();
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
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
        <XAxis 
          dataKey="name" 
          className="text-gray-600 dark:text-gray-300"
          fontSize={12}
        />
        <YAxis 
          className="text-gray-600 dark:text-gray-300"
          fontSize={12}
        />
        <Tooltip 
          contentStyle={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            border: 'none',
            borderRadius: '8px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
          }}
        />
        <Line 
          type="monotone" 
          dataKey="attendance" 
          stroke="#3B82F6" 
          strokeWidth={3}
          dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
        />
        <Line 
          type="monotone" 
          dataKey="target" 
          stroke="#10B981" 
          strokeWidth={2}
          strokeDasharray="5 5"
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default AttendanceChart;