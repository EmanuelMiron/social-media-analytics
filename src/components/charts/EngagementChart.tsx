import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DateRange } from '../../types/analytics';
import { mockAnalyticsData, filterDataByDateRange } from '../../data/mockData';

interface EngagementChartProps {
  dateRange: DateRange;
}

const EngagementChart: React.FC<EngagementChartProps> = ({ dateRange }) => {
  const { posts } = mockAnalyticsData;
  
  // Filter posts based on date range
  const filteredPosts = filterDataByDateRange(posts, dateRange, 'timestamp');
  
  // Calculate engagement metrics from filtered data
  const engagementMetrics = {
    likes: filteredPosts.reduce((sum, post) => sum + post.likes, 0),
    comments: filteredPosts.reduce((sum, post) => sum + post.comments, 0),
    shares: filteredPosts.reduce((sum, post) => sum + post.shares, 0),
    saves: filteredPosts.reduce((sum, post) => sum + post.saves, 0)
  };
  
  const data = [
    {
      name: 'Likes',
      value: engagementMetrics.likes,
      color: '#ef4444'
    },
    {
      name: 'Comments',
      value: engagementMetrics.comments,
      color: '#3b82f6'
    },
    {
      name: 'Shares',
      value: engagementMetrics.shares,
      color: '#10b981'
    },
    {
      name: 'Saves',
      value: engagementMetrics.saves,
      color: '#f59e0b'
    }
  ];

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const totalEngagement = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text">Engagement Breakdown</h3>
          <p className="text-sm text-gray-500 dark:text-dark-text-secondary">Total interactions across all posts</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">
            {formatNumber(totalEngagement)}
          </p>
          <p className="text-sm text-gray-500 dark:text-dark-text-secondary">Total Engagement</p>
        </div>
      </div>
      
      <div className="h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="dark:stroke-dark-border" />
            <XAxis 
              dataKey="name" 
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
              formatter={(value: number) => [formatNumber(value), 'Count']}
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
            <Bar 
              dataKey="value" 
              fill="#3b82f6"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      {/* Engagement Stats */}
      <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200 dark:border-dark-border">
        {data.map((item, index) => (
          <div key={index} className="text-center">
            <div className={`w-3 h-3 rounded-full mx-auto mb-2`} style={{ backgroundColor: item.color }}></div>
            <p className="text-sm font-medium text-gray-900 dark:text-dark-text">{formatNumber(item.value)}</p>
            <p className="text-xs text-gray-500 dark:text-dark-text-secondary">{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EngagementChart;