export interface FollowerGrowthData {
  date: string;
  followers: number;
  growth: number;
}

export interface EngagementMetrics {
  likes: number;
  comments: number;
  shares: number;
  saves: number;
}

export interface PostData {
  id: string;
  imageUrl: string;
  caption: string;
  timestamp: string;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  reach: number;
  impressions: number;
  hashtags: string[];
  type: 'photo' | 'video' | 'carousel';
}

export interface StoryData {
  id: string;
  timestamp: string;
  views: number;
  exits: number;
  replies: number;
  reach: number;
  impressions: number;
}

export interface DemographicData {
  ageGroups: {
    '13-17': number;
    '18-24': number;
    '25-34': number;
    '35-44': number;
    '45-54': number;
    '55-64': number;
    '65+': number;
  };
  gender: {
    male: number;
    female: number;
    other: number;
  };
  locations: {
    country: string;
    percentage: number;
  }[];
}

export interface PostingTimeData {
  hour: number;
  day: number; // 0 = Sunday, 1 = Monday, etc.
  engagement: number;
}

export interface HashtagPerformance {
  hashtag: string;
  posts: number;
  reach: number;
  impressions: number;
  engagement: number;
}

export interface AnalyticsData {
  overview: {
    followers: number;
    followerGrowth: number;
    engagementRate: number;
    engagementGrowth: number;
    reach: number;
    reachGrowth: number;
    impressions: number;
    impressionsGrowth: number;
    profileVisits: number;
    profileVisitsGrowth: number;
    websiteClicks: number;
    websiteClicksGrowth: number;
  };
  followerGrowth: FollowerGrowthData[];
  engagementMetrics: EngagementMetrics;
  posts: PostData[];
  stories: StoryData[];
  demographics: DemographicData;
  postingTimes: PostingTimeData[];
  hashtags: HashtagPerformance[];
}

export type DateRange = '7d' | '30d' | '90d' | 'custom';

export interface DateRangeOption {
  value: DateRange;
  label: string;
}