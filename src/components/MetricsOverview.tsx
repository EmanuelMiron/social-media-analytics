import React from 'react';
import { Users, Heart, Eye, MousePointer, TrendingUp, TrendingDown } from 'lucide-react';
import { DateRange } from '../types/analytics';
import { mockAnalyticsData, filterDataByDateRange } from '../data/mockData';

interface MetricsOverviewProps {
  dateRange: DateRange;
}

interface MetricCardProps {
  title: string;
  value: string;
  growth: number;
  icon: React.ReactNode;
  color: string;
  darkColor: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, growth, icon, color, darkColor }) => {
  const isPositive = growth >= 0;
  
  return (
    <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border hover:shadow-md transition-all duration-200 animate-slide-up">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-dark-text-secondary">{title}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-dark-text mt-1">{value}</p>
        </div>
        <div className={`p-3 rounded-lg ${color} dark:${darkColor}`}>
          {icon}
        </div>
      </div>
      
      <div className="flex items-center mt-4">
        {isPositive ? (
          <TrendingUp className="w-4 h-4 text-green-500 dark:text-green-400 mr-1" />
        ) : (
          <TrendingDown className="w-4 h-4 text-red-500 dark:text-red-400 mr-1" />
        )}
        <span className={`text-sm font-medium ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
          {isPositive ? '+' : ''}{growth.toFixed(1)}%
        </span>
        <span className="text-sm text-gray-500 dark:text-dark-text-secondary ml-1">vs last period</span>
      </div>
    </div>
  );
};

const MetricsOverview: React.FC<MetricsOverviewProps> = ({ dateRange }) => {
  const { overview, posts } = mockAnalyticsData;
  
  // Filter posts based on date range for more accurate metrics
  const filteredPosts = filterDataByDateRange(posts, dateRange, 'timestamp');
  
  // Recalculate metrics based on filtered data
  const totalLikes = filteredPosts.reduce((sum, post) => sum + post.likes, 0);
  const totalComments = filteredPosts.reduce((sum, post) => sum + post.comments, 0);
  const totalShares = filteredPosts.reduce((sum, post) => sum + post.shares, 0);
  const totalSaves = filteredPosts.reduce((sum, post) => sum + post.saves, 0);
  const totalReach = filteredPosts.reduce((sum, post) => sum + post.reach, 0);
  const totalImpressions = filteredPosts.reduce((sum, post) => sum + post.impressions, 0);
  
  const engagementRate = totalImpressions > 0 ? ((totalLikes + totalComments + totalShares + totalSaves) / totalImpressions) * 100 : 0;
  
  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const metrics = [
    {
      title: 'Followers',
      value: formatNumber(overview.followers),
      growth: overview.followerGrowth,
      icon: <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
      color: 'bg-blue-50',
      darkColor: 'bg-blue-900/30'
    },
    {
      title: 'Engagement Rate',
      value: `${Math.round(engagementRate * 100) / 100}%`,
      growth: overview.engagementGrowth,
      icon: <Heart className="w-6 h-6 text-pink-600 dark:text-pink-400" />,
      color: 'bg-pink-50',
      darkColor: 'bg-pink-900/30'
    },
    {
      title: 'Reach',
      value: formatNumber(totalReach),
      growth: overview.reachGrowth,
      icon: <Eye className="w-6 h-6 text-purple-600 dark:text-purple-400" />,
      color: 'bg-purple-50',
      darkColor: 'bg-purple-900/30'
    },
    {
      title: 'Profile Visits',
      value: formatNumber(overview.profileVisits),
      growth: overview.profileVisitsGrowth,
      icon: <MousePointer className="w-6 h-6 text-green-600 dark:text-green-400" />,
      color: 'bg-green-50',
      darkColor: 'bg-green-900/30'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => (
        <MetricCard
          key={index}
          title={metric.title}
          value={metric.value}
          growth={metric.growth}
          icon={metric.icon}
          color={metric.color}
          darkColor={metric.darkColor}
        />
      ))}
    </div>
  );
};

export default MetricsOverview;