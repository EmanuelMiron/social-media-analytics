import React from 'react';
import { Clock, TrendingUp, Calendar } from 'lucide-react';
import { DateRange } from '../../types/analytics';
import { mockAnalyticsData } from '../../data/mockData';

interface ScheduleTabProps {
  dateRange: DateRange;
}

const ScheduleTab: React.FC<ScheduleTabProps> = () => {
  const { postingTimes } = mockAnalyticsData;
  
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const hours = Array.from({ length: 24 }, (_, i) => i);
  
  // Get max engagement for color scaling
  const maxEngagement = Math.max(...postingTimes.map(pt => pt.engagement));
  
  // Get best posting times
  const bestTimes = postingTimes
    .sort((a, b) => b.engagement - a.engagement)
    .slice(0, 5)
    .map(pt => ({
      ...pt,
      dayName: days[pt.day],
      hourFormatted: pt.hour === 0 ? '12 AM' : pt.hour < 12 ? `${pt.hour} AM` : pt.hour === 12 ? '12 PM' : `${pt.hour - 12} PM`
    }));

  // Calculate average engagement by day
  const avgEngagementByDay = days.map((day, dayIndex) => {
    const dayData = postingTimes.filter(pt => pt.day === dayIndex);
    const avgEngagement = dayData.reduce((sum, pt) => sum + pt.engagement, 0) / dayData.length;
    return {
      day,
      engagement: Math.round(avgEngagement)
    };
  });



  const getHeatmapColor = (engagement: number) => {
    const intensity = engagement / maxEngagement;
    if (intensity > 0.8) return 'bg-blue-600 dark:bg-blue-500';
    if (intensity > 0.6) return 'bg-blue-500 dark:bg-blue-400';
    if (intensity > 0.4) return 'bg-blue-400 dark:bg-blue-300';
    if (intensity > 0.2) return 'bg-blue-300 dark:bg-blue-200';
    if (intensity > 0.1) return 'bg-blue-200 dark:bg-blue-100';
    return 'bg-gray-100 dark:bg-gray-700';
  };

  const getHeatmapData = (day: number, hour: number) => {
    return postingTimes.find(pt => pt.day === day && pt.hour === hour);
  };

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
              <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-dark-text-secondary">Best Hour</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">{bestTimes[0]?.hourFormatted}</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-50 dark:bg-green-900/30 rounded-lg">
              <Calendar className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-dark-text-secondary">Best Day</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">{bestTimes[0]?.dayName}</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-dark-text-secondary">Peak Engagement</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">{bestTimes[0]?.engagement}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Posting Times Heatmap */}
      <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text">Best Posting Times</h3>
            <p className="text-sm text-gray-500 dark:text-dark-text-secondary">Engagement levels by day and hour</p>
          </div>
          <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-dark-text-secondary">
            <span>Low</span>
            <div className="flex space-x-1">
              <div className="w-3 h-3 bg-gray-100 dark:bg-gray-700 rounded"></div>
              <div className="w-3 h-3 bg-blue-200 dark:bg-blue-100 rounded"></div>
              <div className="w-3 h-3 bg-blue-400 dark:bg-blue-300 rounded"></div>
              <div className="w-3 h-3 bg-blue-600 dark:bg-blue-500 rounded"></div>
            </div>
            <span>High</span>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <div className="min-w-full">
            {/* Hour labels */}
            <div className="flex mb-2">
              <div className="w-12"></div>
              {hours.map(hour => (
                <div key={hour} className="w-8 text-xs text-gray-500 dark:text-dark-text-secondary text-center">
                  {hour === 0 ? '12a' : hour < 12 ? `${hour}a` : hour === 12 ? '12p' : `${hour - 12}p`}
                </div>
              ))}
            </div>
            
            {/* Heatmap grid */}
            {days.map((day, dayIndex) => (
              <div key={day} className="flex items-center mb-1">
                <div className="w-12 text-sm text-gray-600 dark:text-dark-text-secondary font-medium">{day}</div>
                {hours.map(hour => {
                  const data = getHeatmapData(dayIndex, hour);
                  const engagement = data?.engagement || 0;
                  return (
                    <div
                      key={`${dayIndex}-${hour}`}
                      className={`w-8 h-8 mr-1 rounded ${getHeatmapColor(engagement)} cursor-pointer hover:ring-2 hover:ring-blue-300 dark:hover:ring-blue-500 transition-all`}
                      title={`${day} ${hour === 0 ? '12 AM' : hour < 12 ? `${hour} AM` : hour === 12 ? '12 PM' : `${hour - 12} PM`}: ${engagement} engagement`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Best Times List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text mb-4">Top 5 Best Times</h3>
          <div className="space-y-3">
            {bestTimes.map((time, index) => (
              <div key={`${time.day}-${time.hour}`} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-blue-600 dark:bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-dark-text">{time.dayName} at {time.hourFormatted}</p>
                    <p className="text-sm text-gray-500 dark:text-dark-text-secondary">Engagement: {time.engagement}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="w-16 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                    <div 
                      className="h-2 bg-blue-600 dark:bg-blue-500 rounded-full"
                      style={{ width: `${(time.engagement / maxEngagement) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text mb-4">Average Engagement by Day</h3>
          <div className="space-y-3">
            {avgEngagementByDay.map((dayData) => (
              <div key={dayData.day} className="flex items-center justify-between">
                <span className="font-medium text-gray-900 dark:text-dark-text">{dayData.day}</span>
                <div className="flex items-center space-x-3">
                  <div className="w-24 h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                    <div 
                      className="h-2 bg-green-500 dark:bg-green-400 rounded-full"
                      style={{ width: `${(dayData.engagement / Math.max(...avgEngagementByDay.map(d => d.engagement))) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 dark:text-dark-text-secondary w-8">{dayData.engagement}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleTab;