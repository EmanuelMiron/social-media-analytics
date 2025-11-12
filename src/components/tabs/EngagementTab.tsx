import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Heart, MessageCircle, Share, Bookmark, TrendingUp, Users } from 'lucide-react';
import { DateRange } from '../../types/analytics';
import { mockAnalyticsData, filterDataByDateRange } from '../../data/mockData';
import { format, parseISO } from 'date-fns';

interface EngagementTabProps {
  dateRange: DateRange;
}

const EngagementTab: React.FC<EngagementTabProps> = ({ dateRange }) => {
  const { posts, followerGrowth } = mockAnalyticsData;
  
  // Filter posts based on date range
  const filteredPosts = filterDataByDateRange(posts, dateRange, 'timestamp');
  
  // Calculate engagement metrics
  const totalLikes = filteredPosts.reduce((sum, post) => sum + post.likes, 0);
  const totalComments = filteredPosts.reduce((sum, post) => sum + post.comments, 0);
  const totalShares = filteredPosts.reduce((sum, post) => sum + post.shares, 0);
  const totalSaves = filteredPosts.reduce((sum, post) => sum + post.saves, 0);
  const totalEngagement = totalLikes + totalComments + totalShares + totalSaves;
  const totalReach = filteredPosts.reduce((sum, post) => sum + post.reach, 0);
  const engagementRate = totalReach > 0 ? (totalEngagement / totalReach) * 100 : 0;
  
  // Engagement over time data
  const engagementOverTime = filteredPosts
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
    .reduce((acc: any[], post) => {
      const date = format(parseISO(post.timestamp), 'yyyy-MM-dd');
      const existingDay = acc.find(item => item.date === date);
      
      if (existingDay) {
        existingDay.likes += post.likes;
        existingDay.comments += post.comments;
        existingDay.shares += post.shares;
        existingDay.saves += post.saves;
        existingDay.total += post.likes + post.comments + post.shares + post.saves;
      } else {
        acc.push({
          date,
          likes: post.likes,
          comments: post.comments,
          shares: post.shares,
          saves: post.saves,
          total: post.likes + post.comments + post.shares + post.saves
        });
      }
      
      return acc;
    }, []);

  // Engagement rate over time
  const engagementRateOverTime = followerGrowth.slice(-30).map((item) => {
    const dayPosts = filteredPosts.filter(post => 
      format(parseISO(post.timestamp), 'yyyy-MM-dd') === item.date
    );
    const dayEngagement = dayPosts.reduce((sum, post) => 
      sum + post.likes + post.comments + post.shares + post.saves, 0
    );
    const dayReach = dayPosts.reduce((sum, post) => sum + post.reach, 0);
    const rate = dayReach > 0 ? (dayEngagement / dayReach) * 100 : 0;
    
    return {
      date: item.date,
      rate: Math.round(rate * 100) / 100,
      followers: item.followers
    };
  });

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <div className="space-y-6">
      {/* Engagement Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
              <Heart className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-dark-text-secondary">Total Likes</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">{formatNumber(totalLikes)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <MessageCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-dark-text-secondary">Total Comments</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">{formatNumber(totalComments)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <Share className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-dark-text-secondary">Total Shares</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">{formatNumber(totalShares)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <Bookmark className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-dark-text-secondary">Total Saves</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">{formatNumber(totalSaves)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Engagement Rate and Total Engagement */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-dark-text-secondary">Engagement Rate</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">{engagementRate.toFixed(2)}%</p>
            </div>
          </div>
          <div className="text-sm text-gray-500 dark:text-dark-text-secondary">
            Based on {formatNumber(totalReach)} total reach
          </div>
        </div>

        <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
              <Users className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-dark-text-secondary">Total Engagement</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">{formatNumber(totalEngagement)}</p>
            </div>
          </div>
          <div className="text-sm text-gray-500 dark:text-dark-text-secondary">
            Across {filteredPosts.length} posts
          </div>
        </div>
      </div>

      {/* Engagement Over Time Chart */}
      <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text mb-4">Engagement Over Time</h3>
        <div className="h-64 md:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={engagementOverTime} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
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
                labelFormatter={(value) => format(parseISO(value), 'MMM dd, yyyy')}
                formatter={(value: number, name: string) => [formatNumber(value), name]}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                }}
                wrapperClassName="dark:bg-dark-card dark:border-dark-border"
                labelClassName="dark:text-dark-text"
                itemStyle={{ color: 'inherit' }}
              />
              <Area 
                type="monotone" 
                dataKey="total" 
                stroke="#3b82f6" 
                fill="#3b82f6" 
                fillOpacity={0.1}
                strokeWidth={2}
                name="Total Engagement"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Engagement Rate Trend */}
      <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text mb-4">Engagement Rate Trend</h3>
        <div className="h-64 md:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={engagementRateOverTime} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="dark:stroke-dark-border" />
              <XAxis 
                dataKey="date" 
                tickFormatter={(value) => format(parseISO(value), 'MMM dd')}
                stroke="#6b7280"
                className="dark:stroke-dark-text-secondary"
                fontSize={12}
              />
              <YAxis 
                tickFormatter={(value) => `${value}%`}
                stroke="#6b7280"
                className="dark:stroke-dark-text-secondary"
                fontSize={12}
              />
              <Tooltip 
                labelFormatter={(value) => format(parseISO(value), 'MMM dd, yyyy')}
                formatter={(value: number) => [`${value}%`, 'Engagement Rate']}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                }}
                wrapperClassName="dark:bg-dark-card dark:border-dark-border"
                labelClassName="dark:text-dark-text"
                itemStyle={{ color: 'inherit' }}
              />
              <Line 
                type="monotone" 
                dataKey="rate" 
                stroke="#10b981" 
                strokeWidth={2}
                dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#10b981', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default EngagementTab;