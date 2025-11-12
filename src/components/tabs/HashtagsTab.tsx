import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter } from 'recharts';
import { Hash, TrendingUp, Eye, Heart, Search } from 'lucide-react';
import { DateRange } from '../../types/analytics';
import { mockAnalyticsData } from '../../data/mockData';

interface HashtagsTabProps {
  dateRange: DateRange;
}

const HashtagsTab: React.FC<HashtagsTabProps> = () => {
  const { hashtags } = mockAnalyticsData;
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'engagement' | 'reach' | 'posts'>('engagement');

  // Filter hashtags based on search term
  const filteredHashtags = hashtags.filter(hashtag =>
    hashtag.hashtag.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort hashtags based on selected criteria
  const sortedHashtags = [...filteredHashtags].sort((a, b) => {
    switch (sortBy) {
      case 'engagement':
        return b.engagement - a.engagement;
      case 'reach':
        return b.reach - a.reach;
      case 'posts':
        return b.posts - a.posts;
      default:
        return 0;
    }
  });

  // Top performing hashtags for chart
  const topHashtags = sortedHashtags.slice(0, 10);

  // Hashtag performance scatter data (reach vs engagement)
  const scatterData = hashtags.map(hashtag => ({
    name: hashtag.hashtag,
    reach: hashtag.reach,
    engagement: hashtag.engagement,
    posts: hashtag.posts
  }));

  // Calculate totals
  const totalReach = hashtags.reduce((sum, h) => sum + h.reach, 0);
  const totalEngagement = hashtags.reduce((sum, h) => sum + h.engagement, 0);
  const avgEngagementRate = (totalEngagement / totalReach) * 100;

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const getPerformanceColor = (engagement: number) => {
    const maxEngagement = Math.max(...hashtags.map(h => h.engagement));
    const percentage = (engagement / maxEngagement) * 100;
    
    if (percentage >= 80) return 'text-green-600 bg-green-50 dark:text-green-300 dark:bg-green-900/30';
    if (percentage >= 60) return 'text-blue-600 bg-blue-50 dark:text-blue-300 dark:bg-blue-900/30';
    if (percentage >= 40) return 'text-yellow-600 bg-yellow-50 dark:text-yellow-300 dark:bg-yellow-900/30';
    return 'text-red-600 bg-red-50 dark:text-red-300 dark:bg-red-900/30';
  };

  return (
    <div className="space-y-6 dark:bg-dark-bg dark:text-dark-text">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 dark:bg-dark-card dark:border-dark-border">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-purple-50 rounded-lg dark:bg-purple-900/20">
              <Hash className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-dark-text-secondary">Total Hashtags</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">{hashtags.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 dark:bg-dark-card dark:border-dark-border">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-50 rounded-lg dark:bg-blue-900/20">
              <Eye className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-dark-text-secondary">Total Reach</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">{formatNumber(totalReach)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 dark:bg-dark-card dark:border-dark-border">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-50 rounded-lg dark:bg-green-900/20">
              <Heart className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-dark-text-secondary">Total Engagement</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">{formatNumber(totalEngagement)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 dark:bg-dark-card dark:border-dark-border">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-orange-50 rounded-lg dark:bg-orange-900/20">
              <TrendingUp className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-dark-text-secondary">Avg Engagement Rate</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">{avgEngagementRate.toFixed(1)}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Top Performing Hashtags Chart */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 dark:bg-dark-card dark:border-dark-border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 dark:text-dark-text">Top Performing Hashtags</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topHashtags} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="dark:stroke-dark-border" />
              <XAxis 
                dataKey="hashtag" 
                stroke="#6b7280"
                fontSize={12}
                angle={-45}
                textAnchor="end"
                height={80}
                className="dark:stroke-dark-text-secondary"
              />
              <YAxis 
                stroke="#6b7280"
                fontSize={12}
                tickFormatter={formatNumber}
                className="dark:stroke-dark-text-secondary"
              />
              <Tooltip 
                formatter={(value: number) => [formatNumber(value), 'Engagement']}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
                wrapperClassName="dark:bg-dark-card dark:border-dark-border"
                labelClassName="dark:text-dark-text"
              />
              <Bar 
                dataKey="engagement" 
                fill="#3b82f6"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Hashtag Performance Scatter Plot */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 dark:bg-dark-card dark:border-dark-border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 dark:text-dark-text">Hashtag Performance: Reach vs Engagement</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart data={scatterData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="dark:stroke-dark-border" />
              <XAxis 
                dataKey="reach" 
                stroke="#6b7280"
                fontSize={12}
                tickFormatter={formatNumber}
                name="Reach"
                className="dark:stroke-dark-text-secondary"
              />
              <YAxis 
                dataKey="engagement"
                stroke="#6b7280"
                fontSize={12}
                tickFormatter={formatNumber}
                name="Engagement"
                className="dark:stroke-dark-text-secondary"
              />
              <Tooltip 
                formatter={(value: number, name: string) => [formatNumber(value), name]}
                labelFormatter={(label) => `Hashtag: ${label}`}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
                wrapperClassName="dark:bg-dark-card dark:border-dark-border"
                labelClassName="dark:text-dark-text"
              />
              <Scatter dataKey="engagement" fill="#3b82f6" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Hashtag List with Search and Filters */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 dark:bg-dark-card dark:border-dark-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 sm:mb-0 dark:text-dark-text">Hashtag Performance List</h3>
          
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-dark-text-secondary" />
              <input
                type="text"
                placeholder="Search hashtags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-dark-bg dark:border-dark-border dark:text-dark-text dark:placeholder-dark-text-secondary"
              />
            </div>

            {/* Sort By */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-dark-bg dark:border-dark-border dark:text-dark-text"
            >
              <option value="engagement" className="dark:bg-dark-bg dark:text-dark-text">Sort by Engagement</option>
              <option value="reach" className="dark:bg-dark-bg dark:text-dark-text">Sort by Reach</option>
              <option value="posts" className="dark:bg-dark-bg dark:text-dark-text">Sort by Posts</option>
            </select>
          </div>
        </div>

        {/* Hashtag Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-dark-border">
            <thead className="bg-gray-50 dark:bg-dark-bg">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-dark-text-secondary">
                  Hashtag
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-dark-text-secondary">
                  Posts
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-dark-text-secondary">
                  Reach
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-dark-text-secondary">
                  Impressions
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-dark-text-secondary">
                  Engagement
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-dark-text-secondary">
                  Performance
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200 dark:bg-dark-card dark:divide-dark-border">
              {sortedHashtags.slice(0, 20).map((hashtag, index) => (
                <tr key={hashtag.hashtag} className="hover:bg-gray-50 dark:hover:bg-dark-bg">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Hash className="w-4 h-4 text-gray-400 mr-2 dark:text-dark-text-secondary" />
                      <span className="text-sm font-medium text-gray-900 dark:text-dark-text">{hashtag.hashtag}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-dark-text">
                    {hashtag.posts}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-dark-text">
                    {formatNumber(hashtag.reach)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-dark-text">
                    {formatNumber(hashtag.impressions)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-dark-text">
                    {formatNumber(hashtag.engagement)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPerformanceColor(hashtag.engagement)}`}>
                      {index < 5 ? 'Excellent' : index < 10 ? 'Good' : index < 15 ? 'Average' : 'Low'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HashtagsTab;