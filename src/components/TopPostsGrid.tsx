import React, { useState } from 'react';
import { Heart, MessageCircle, Share, Bookmark, Eye, MoreHorizontal } from 'lucide-react';
import { DateRange } from '../types/analytics';
import { mockAnalyticsData, filterDataByDateRange } from '../data/mockData';
import { format, parseISO } from 'date-fns';

interface TopPostsGridProps {
  dateRange: DateRange;
}

const TopPostsGrid: React.FC<TopPostsGridProps> = ({ dateRange }) => {
  const { posts } = mockAnalyticsData;
  const [selectedPost, setSelectedPost] = useState<string | null>(null);
  
  // Filter posts based on date range
  const filteredPosts = filterDataByDateRange(posts, dateRange, 'timestamp');
  
  // Get top 12 posts by engagement
  const topPosts = filteredPosts
    .map(post => ({
      ...post,
      totalEngagement: post.likes + post.comments + post.shares + post.saves
    }))
    .sort((a, b) => b.totalEngagement - a.totalEngagement)
    .slice(0, 12);

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const PostModal = ({ postId }: { postId: string }) => {
    const post = posts.find(p => p.id === postId);
    if (!post) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white dark:bg-dark-card rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text">Post Analytics</h3>
              <button
                onClick={() => setSelectedPost(null)}
                className="text-gray-400 hover:text-gray-600 dark:text-dark-text-secondary dark:hover:text-dark-text"
              >
                ×
              </button>
            </div>
            
            <div className="space-y-4">
              <img
                src={post.imageUrl}
                alt="Post"
                className="w-full h-64 object-cover rounded-lg"
              />
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-dark-bg p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Heart className="w-4 h-4 text-red-500" />
                    <span className="text-sm font-medium text-gray-900 dark:text-dark-text">Likes</span>
                  </div>
                  <p className="text-xl font-bold text-gray-900 dark:text-dark-text">{formatNumber(post.likes)}</p>
                </div>
                
                <div className="bg-gray-50 dark:bg-dark-bg p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <MessageCircle className="w-4 h-4 text-blue-500" />
                    <span className="text-sm font-medium text-gray-900 dark:text-dark-text">Comments</span>
                  </div>
                  <p className="text-xl font-bold text-gray-900 dark:text-dark-text">{formatNumber(post.comments)}</p>
                </div>
                
                <div className="bg-gray-50 dark:bg-dark-bg p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Share className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-medium text-gray-900 dark:text-dark-text">Shares</span>
                  </div>
                  <p className="text-xl font-bold text-gray-900 dark:text-dark-text">{formatNumber(post.shares)}</p>
                </div>
                
                <div className="bg-gray-50 dark:bg-dark-bg p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Bookmark className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm font-medium text-gray-900 dark:text-dark-text">Saves</span>
                  </div>
                  <p className="text-xl font-bold text-gray-900 dark:text-dark-text">{formatNumber(post.saves)}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-dark-bg p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Eye className="w-4 h-4 text-purple-500" />
                    <span className="text-sm font-medium text-gray-900 dark:text-dark-text">Reach</span>
                  </div>
                  <p className="text-xl font-bold text-gray-900 dark:text-dark-text">{formatNumber(post.reach)}</p>
                </div>
                
                <div className="bg-gray-50 dark:bg-dark-bg p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Eye className="w-4 h-4 text-indigo-500" />
                    <span className="text-sm font-medium text-gray-900 dark:text-dark-text">Impressions</span>
                  </div>
                  <p className="text-xl font-bold text-gray-900 dark:text-dark-text">{formatNumber(post.impressions)}</p>
                </div>
              </div>
              
              <div className="bg-gray-50 dark:bg-dark-bg p-4 rounded-lg">
                <p className="text-sm font-medium text-gray-900 dark:text-dark-text mb-2">Caption</p>
                <p className="text-gray-700 dark:text-dark-text">{post.caption}</p>
                <p className="text-xs text-gray-500 dark:text-dark-text-secondary mt-2">
                  Posted on {format(parseISO(post.timestamp), 'MMM dd, yyyy at HH:mm')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text">Top Performing Posts</h3>
          <p className="text-sm text-gray-500 dark:text-dark-text-secondary">Your best content by engagement</p>
        </div>
        <button className="text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium">
          View All
        </button>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {topPosts.map((post) => (
          <div
            key={post.id}
            className="relative group cursor-pointer"
            onClick={() => setSelectedPost(post.id)}
          >
            <div className="aspect-square rounded-lg overflow-hidden">
              <img
                src={post.imageUrl}
                alt="Post"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-200 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-white text-center">
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center space-x-1">
                      <Heart className="w-4 h-4" />
                      <span>{formatNumber(post.likes)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MessageCircle className="w-4 h-4" />
                      <span>{formatNumber(post.comments)}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Post type indicator */}
              {post.type === 'video' && (
                <div className="absolute top-2 right-2 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded">
                  Video
                </div>
              )}
              {post.type === 'carousel' && (
                <div className="absolute top-2 right-2 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded">
                  Carousel
                </div>
              )}
            </div>
            
            {/* Quick stats */}
            <div className="mt-2 flex items-center justify-between text-xs text-gray-500 dark:text-dark-text-secondary">
              <span>{format(parseISO(post.timestamp), 'MMM dd')}</span>
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  <Heart className="w-3 h-3" />
                  <span>{formatNumber(post.likes)}</span>
                </div>
                <button className="hover:text-gray-700 dark:hover:text-dark-text">
                  <MoreHorizontal className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {selectedPost && <PostModal postId={selectedPost} />}
    </div>
  );
};

export default TopPostsGrid;