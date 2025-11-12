import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format, parseISO } from 'date-fns';
import { DateRange } from '../../types/analytics';
import { mockAnalyticsData } from '../../data/mockData';

interface FollowerGrowthChartProps {
  dateRange: DateRange;
}

const FollowerGrowthChart: React.FC<FollowerGrowthChartProps> = ({ dateRange }) => {
  const { followerGrowth } = mockAnalyticsData;
  
  // Filter data based on date range
  const getFilteredData = () => {
    let daysBack = 30;
    
    switch (dateRange) {
      case '7d':
        daysBack = 7;
        break;
      case '30d':
        daysBack = 30;
        break;
      case '90d':
        daysBack = 90;
        break;
      default:
        daysBack = 30;
    }
    
    return followerGrowth.slice(-daysBack);
  };

  const data = getFilteredData();

  const formatTooltipDate = (value: string) => {
    return format(parseISO(value), 'MMM dd, yyyy');
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text">Follower Growth</h3>
          <p className="text-sm text-gray-500 dark:text-dark-text-secondary">Track your follower count over time</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">
            {formatNumber(data[data.length - 1]?.followers || 0)}
          </p>
          <p className="text-sm text-gray-500 dark:text-dark-text-secondary">Total Followers</p>
        </div>
      </div>
      
      <div className="h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="dark:stroke-dark-border" />
            <XAxis 
              dataKey="date" 
              tickFormatter={(value) => format(parseISO(value), 'MMM dd')}
              stroke="#6b7280"
              className="dark:stroke-dark-text-secondary"
              fontSize={12}
            />
            <YAxis 
              tickFormatter={formatNumber}
              stroke="#6b7280"
              className="dark:stroke-dark-text-secondary"
              fontSize={12}
            />
            <Tooltip 
              labelFormatter={formatTooltipDate}
              formatter={(value: number) => [formatNumber(value), 'Followers']}
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              }}
              wrapperClassName="dark:bg-dark-card dark:border-dark-border"
              labelClassName="dark:text-dark-text"
              itemStyle={{ color: '#333' }}
            />
            <Line 
              type="monotone" 
              dataKey="followers" 
              stroke="#3b82f6" 
              strokeWidth={2}
              dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default FollowerGrowthChart;