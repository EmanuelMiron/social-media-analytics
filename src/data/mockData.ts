import { subDays, format, addDays } from 'date-fns';
import { AnalyticsData, FollowerGrowthData, PostData, StoryData, DemographicData, PostingTimeData, HashtagPerformance } from '../types/analytics';

// Generate realistic follower growth data for the past 6+ months
const generateFollowerGrowthData = (): FollowerGrowthData[] => {
  const data: FollowerGrowthData[] = [];
  const startDate = subDays(new Date(), 180); // 6 months ago
  let currentFollowers = 45000; // Starting follower count
  
  for (let i = 0; i <= 180; i++) {
    const date = addDays(startDate, i);
    const dailyGrowth = Math.floor(Math.random() * 100) + 20; // 20-120 followers per day
    const weekendMultiplier = date.getDay() === 0 || date.getDay() === 6 ? 0.7 : 1;
    const adjustedGrowth = Math.floor(dailyGrowth * weekendMultiplier);
    
    currentFollowers += adjustedGrowth;
    
    data.push({
      date: format(date, 'yyyy-MM-dd'),
      followers: currentFollowers,
      growth: adjustedGrowth
    });
  }
  
  return data;
};

// Generate mock post data with realistic engagement
const generatePostData = (): PostData[] => {
  const posts: PostData[] = [];
  const hashtags = [
    '#photography', '#lifestyle', '#travel', '#fashion', '#food',
    '#fitness', '#motivation', '#art', '#nature', '#sunset',
    '#coffee', '#weekend', '#selfie', '#ootd', '#instagood',
    '#photooftheday', '#beautiful', '#happy', '#love', '#style'
  ];
  
  const postTypes: ('photo' | 'video' | 'carousel')[] = ['photo', 'video', 'carousel'];
  
  for (let i = 0; i < 500; i++) {
    const timestamp = subDays(new Date(), Math.floor(Math.random() * 180));
    const type = postTypes[Math.floor(Math.random() * postTypes.length)];
    const baseEngagement = Math.floor(Math.random() * 5000) + 500;
    
    // Video posts typically get higher engagement
    const typeMultiplier = type === 'video' ? 1.5 : type === 'carousel' ? 1.2 : 1;
    const likes = Math.floor(baseEngagement * typeMultiplier);
    const comments = Math.floor(likes * (Math.random() * 0.1 + 0.02)); // 2-12% of likes
    const shares = Math.floor(likes * (Math.random() * 0.05 + 0.01)); // 1-6% of likes
    const saves = Math.floor(likes * (Math.random() * 0.08 + 0.02)); // 2-10% of likes
    
    const selectedHashtags = hashtags
      .sort(() => 0.5 - Math.random())
      .slice(0, Math.floor(Math.random() * 8) + 3); // 3-10 hashtags
    
    posts.push({
      id: `post_${i + 1}`,
      imageUrl: `https://picsum.photos/400/400?random=${i + 1}`,
      caption: `Amazing ${type} content! ${selectedHashtags.slice(0, 3).join(' ')}`,
      timestamp: format(timestamp, 'yyyy-MM-dd HH:mm:ss'),
      likes,
      comments,
      shares,
      saves,
      reach: Math.floor(likes * (Math.random() * 3 + 2)), // 2-5x likes
      impressions: Math.floor(likes * (Math.random() * 5 + 3)), // 3-8x likes
      hashtags: selectedHashtags,
      type
    });
  }
  
  return posts.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};

// Generate story analytics data
const generateStoryData = (): StoryData[] => {
  const stories: StoryData[] = [];
  
  for (let i = 0; i < 100; i++) {
    const timestamp = subDays(new Date(), Math.floor(Math.random() * 30)); // Last 30 days
    const views = Math.floor(Math.random() * 8000) + 2000;
    
    stories.push({
      id: `story_${i + 1}`,
      timestamp: format(timestamp, 'yyyy-MM-dd HH:mm:ss'),
      views,
      exits: Math.floor(views * (Math.random() * 0.3 + 0.1)), // 10-40% exit rate
      replies: Math.floor(views * (Math.random() * 0.05 + 0.01)), // 1-6% reply rate
      reach: Math.floor(views * (Math.random() * 0.2 + 0.8)), // 80-100% of views
      impressions: Math.floor(views * (Math.random() * 0.5 + 1.1)) // 110-160% of views
    });
  }
  
  return stories.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
};

// Generate demographic data
const generateDemographicData = (): DemographicData => {
  return {
    ageGroups: {
      '13-17': 8,
      '18-24': 32,
      '25-34': 28,
      '35-44': 18,
      '45-54': 10,
      '55-64': 3,
      '65+': 1
    },
    gender: {
      male: 45,
      female: 52,
      other: 3
    },
    locations: [
      { country: 'United States', percentage: 35 },
      { country: 'United Kingdom', percentage: 15 },
      { country: 'Canada', percentage: 12 },
      { country: 'Australia', percentage: 8 },
      { country: 'Germany', percentage: 7 },
      { country: 'France', percentage: 6 },
      { country: 'Brazil', percentage: 5 },
      { country: 'India', percentage: 4 },
      { country: 'Japan', percentage: 3 },
      { country: 'Others', percentage: 5 }
    ]
  };
};

// Generate posting time heatmap data
const generatePostingTimeData = (): PostingTimeData[] => {
  const data: PostingTimeData[] = [];
  
  for (let day = 0; day < 7; day++) {
    for (let hour = 0; hour < 24; hour++) {
      let engagement = Math.random() * 100;
      
      // Higher engagement during peak hours
      if ((hour >= 8 && hour <= 10) || (hour >= 17 && hour <= 21)) {
        engagement *= 1.5;
      }
      
      // Lower engagement during night hours
      if (hour >= 23 || hour <= 6) {
        engagement *= 0.3;
      }
      
      // Weekend patterns
      if (day === 0 || day === 6) {
        if (hour >= 10 && hour <= 14) {
          engagement *= 1.3;
        }
      }
      
      data.push({
        hour,
        day,
        engagement: Math.floor(engagement)
      });
    }
  }
  
  return data;
};

// Generate hashtag performance data
const generateHashtagData = (): HashtagPerformance[] => {
  const hashtags = [
    '#photography', '#lifestyle', '#travel', '#fashion', '#food',
    '#fitness', '#motivation', '#art', '#nature', '#sunset',
    '#coffee', '#weekend', '#selfie', '#ootd', '#instagood',
    '#photooftheday', '#beautiful', '#happy', '#love', '#style',
    '#adventure', '#explore', '#wanderlust', '#inspiration', '#goals'
  ];
  
  return hashtags.map(hashtag => {
    const posts = Math.floor(Math.random() * 50) + 5;
    const avgReach = Math.floor(Math.random() * 3000) + 500;
    
    return {
      hashtag,
      posts,
      reach: avgReach * posts,
      impressions: Math.floor(avgReach * posts * (Math.random() * 2 + 1.5)),
      engagement: Math.floor(avgReach * posts * (Math.random() * 0.1 + 0.03))
    };
  }).sort((a, b) => b.engagement - a.engagement);
};

// Generate complete analytics data
export const generateMockAnalyticsData = (): AnalyticsData => {
  const followerGrowthData = generateFollowerGrowthData();
  const currentFollowers = followerGrowthData[followerGrowthData.length - 1].followers;
  const previousFollowers = followerGrowthData[followerGrowthData.length - 8].followers; // 7 days ago
  const followerGrowth = ((currentFollowers - previousFollowers) / previousFollowers) * 100;
  
  const posts = generatePostData();
  const recentPosts = posts.slice(0, 30); // Last 30 posts
  const totalLikes = recentPosts.reduce((sum, post) => sum + post.likes, 0);
  const totalComments = recentPosts.reduce((sum, post) => sum + post.comments, 0);
  const totalShares = recentPosts.reduce((sum, post) => sum + post.shares, 0);
  const totalSaves = recentPosts.reduce((sum, post) => sum + post.saves, 0);
  const totalReach = recentPosts.reduce((sum, post) => sum + post.reach, 0);
  const totalImpressions = recentPosts.reduce((sum, post) => sum + post.impressions, 0);
  
  const engagementRate = ((totalLikes + totalComments + totalShares + totalSaves) / totalImpressions) * 100;
  
  return {
    overview: {
      followers: currentFollowers,
      followerGrowth: Math.round(followerGrowth * 100) / 100,
      engagementRate: Math.round(engagementRate * 100) / 100,
      engagementGrowth: Math.round((Math.random() * 10 - 2) * 100) / 100, // -2% to +8%
      reach: totalReach,
      reachGrowth: Math.round((Math.random() * 20 - 5) * 100) / 100, // -5% to +15%
      impressions: totalImpressions,
      impressionsGrowth: Math.round((Math.random() * 15 - 3) * 100) / 100, // -3% to +12%
      profileVisits: Math.floor(Math.random() * 5000) + 2000,
      profileVisitsGrowth: Math.round((Math.random() * 25 - 8) * 100) / 100, // -8% to +17%
      websiteClicks: Math.floor(Math.random() * 800) + 200,
      websiteClicksGrowth: Math.round((Math.random() * 30 - 10) * 100) / 100 // -10% to +20%
    },
    followerGrowth: followerGrowthData,
    engagementMetrics: {
      likes: totalLikes,
      comments: totalComments,
      shares: totalShares,
      saves: totalSaves
    },
    posts,
    stories: generateStoryData(),
    demographics: generateDemographicData(),
    postingTimes: generatePostingTimeData(),
    hashtags: generateHashtagData()
  };
};

// Export the generated data
export const mockAnalyticsData = generateMockAnalyticsData();

// Helper function to filter data by date range
export const filterDataByDateRange = (data: any[], dateRange: string, dateField: string = 'date') => {
  const now = new Date();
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
  
  const cutoffDate = subDays(now, daysBack);
  
  return data.filter(item => {
    const itemDate = new Date(item[dateField]);
    return itemDate >= cutoffDate;
  });
};