import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Image, Video, Layers, Heart, MessageCircle, Share, Bookmark, Eye, Filter } from 'lucide-react';
import { DateRange } from '../../types/analytics';
import { mockAnalyticsData } from '../../data/mockData';
import { format, parseISO } from 'date-fns';

interface ContentTabProps {
  dateRange: DateRange;
}

const ContentTab: React.FC<ContentTabProps> = () => {
  const { posts, stories } = mockAnalyticsData;
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'photo' | 'video' | 'carousel'>('all');
  const [sortBy, setSortBy] = useState<'engagement' | 'likes' | 'reach' | 'date'>('engagement');

  // Filter posts based on selected filter
  const filteredPosts = selectedFilter === 'all' 
    ? posts 
    : posts.filter(post => post.type === selectedFilter);

  // Sort posts based on selected criteria
  const sortedPosts = [...filteredPosts].sort((a, b) => {
    switch (sortBy) {
      case 'engagement':
        return (b.likes + b.comments + b.shares + b.saves) - (a.likes + a.comments + a.shares + a.saves);
      case 'likes':
        return b.likes - a.likes;
      case 'reach':
        return b.reach - a.reach;
      case 'date':
        return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
      default:
        return 0;
    }
  });

  // Content type distribution
  const contentTypes = [
    { 
      type: 'photo', 
      count: posts.filter(p => p.type === 'photo').length,
      icon: Image,
      color: 'bg-blue-50 text-blue-600',
      darkColor: 'bg-blue-900/30 text-blue-400'
    },
    { 
      type: 'video', 
      count: posts.filter(p => p.type === 'video').length,
      icon: Video,
      color: 'bg-red-50 text-red-600',
      darkColor: 'bg-red-900/30 text-red-400'
    },
    { 
      type: 'carousel', 
      count: posts.filter(p => p.type === 'carousel').length,
      icon: Layers,
      color: 'bg-green-50 text-green-600',
      darkColor: 'bg-green-900/30 text-green-400'
    }
  ];

  // Performance by content type
  const performanceByType = ['photo', 'video', 'carousel'].map(type => {
    const typePosts = posts.filter(p => p.type === type);
    const avgLikes = typePosts.reduce((sum, p) => sum + p.likes, 0) / typePosts.length;
    const avgComments = typePosts.reduce((sum, p) => sum + p.comments, 0) / typePosts.length;
    const avgShares = typePosts.reduce((sum, p) => sum + p.shares, 0) / typePosts.length;
    const avgSaves = typePosts.reduce((sum, p) => sum + p.saves, 0) / typePosts.length;
    
    return {
      type: type.charAt(0).toUpperCase() + type.slice(1),
      likes: Math.round(avgLikes),
      comments: Math.round(avgComments),
      shares: Math.round(avgShares),
      saves: Math.round(avgSaves),
      total: Math.round(avgLikes + avgComments + avgShares + avgSaves)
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
      {/* Content Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
              <Image className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-dark-text-secondary">Total Posts</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">{posts.length}</p>
            </div>
          </div>
        </div>

        {contentTypes.map((contentType) => {
          const Icon = contentType.icon;
          return (
            <div key={contentType.type} className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
              <div className="flex items-center space-x-3">
                <div className={`p-3 rounded-lg ${contentType.color} dark:${contentType.darkColor}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-dark-text-secondary capitalize">{contentType.type}s</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">{contentType.count}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Performance by Content Type Chart */}
      <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text mb-4">Average Performance by Content Type</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={performanceByType} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="dark:stroke-dark-border" />
              <XAxis dataKey="type" stroke="#6b7280" className="dark:stroke-dark-text-secondary" fontSize={12} />
              <YAxis stroke="#6b7280" className="dark:stroke-dark-text-secondary" fontSize={12} />
              <Tooltip 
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
              <Bar dataKey="likes" stackId="a" fill="#ef4444" name="Likes" />
              <Bar dataKey="comments" stackId="a" fill="#3b82f6" name="Comments" />
              <Bar dataKey="shares" stackId="a" fill="#10b981" name="Shares" />
              <Bar dataKey="saves" stackId="a" fill="#f59e0b" name="Saves" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Content Grid with Filters */}
      <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text mb-4 sm:mb-0">Content Performance</h3>
          
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
            {/* Content Type Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-500 dark:text-dark-text-secondary" />
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value as any)}
                className="border border-gray-300 dark:border-dark-border rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-dark-card text-gray-900 dark:text-dark-text"
              >
                <option value="all">All Types</option>
                <option value="photo">Photos</option>
                <option value="video">Videos</option>
                <option value="carousel">Carousels</option>
              </select>
            </div>

            {/* Sort By */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="border border-gray-300 dark:border-dark-border rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-dark-card text-gray-900 dark:text-dark-text"
            >
              <option value="engagement">Sort by Engagement</option>
              <option value="likes">Sort by Likes</option>
              <option value="reach">Sort by Reach</option>
              <option value="date">Sort by Date</option>
            </select>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedPosts.slice(0, 12).map((post) => (
            <div key={post.id} className="border border-gray-200 dark:border-dark-border rounded-lg overflow-hidden hover:shadow-md transition-shadow bg-white dark:bg-dark-card">
              <div className="relative">
                <img
                  src={post.imageUrl}
                  alt="Post"
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-2 right-2 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded capitalize">
                  {post.type}
                </div>
              </div>
              
              <div className="p-4">
                <p className="text-sm text-gray-600 dark:text-dark-text-secondary mb-3 line-clamp-2">{post.caption}</p>
                
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div className="flex items-center space-x-1 text-sm text-gray-600 dark:text-dark-text-secondary">
                    <Heart className="w-4 h-4 text-red-500" />
                    <span>{formatNumber(post.likes)}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-600 dark:text-dark-text-secondary">
                    <MessageCircle className="w-4 h-4 text-blue-500" />
                    <span>{formatNumber(post.comments)}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-600 dark:text-dark-text-secondary">
                    <Share className="w-4 h-4 text-green-500" />
                    <span>{formatNumber(post.shares)}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-600 dark:text-dark-text-secondary">
                    <Bookmark className="w-4 h-4 text-yellow-500" />
                    <span>{formatNumber(post.saves)}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-dark-text-secondary pt-3 border-t border-gray-100 dark:border-dark-border">
                  <div className="flex items-center space-x-1">
                    <Eye className="w-3 h-3" />
                    <span>{formatNumber(post.reach)} reach</span>
                  </div>
                  <span>{format(parseISO(post.timestamp), 'MMM dd, yyyy')}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stories Analytics */}
      <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text mb-4">Stories Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">{stories.length}</p>
            <p className="text-sm text-gray-600 dark:text-dark-text-secondary">Total Stories</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">
              {formatNumber(stories.reduce((sum, s) => sum + s.views, 0))}
            </p>
            <p className="text-sm text-gray-600 dark:text-dark-text-secondary">Total Views</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">
              {formatNumber(stories.reduce((sum, s) => sum + s.replies, 0))}
            </p>
            <p className="text-sm text-gray-600 dark:text-dark-text-secondary">Total Replies</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">
              {Math.round((stories.reduce((sum, s) => sum + s.views, 0) / stories.length))}
            </p>
            <p className="text-sm text-gray-600 dark:text-dark-text-secondary">Avg Views per Story</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentTab;