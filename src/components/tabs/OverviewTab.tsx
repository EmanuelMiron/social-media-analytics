import React from 'react';
import { DateRange } from '../../types/analytics';
import MetricsOverview from '../MetricsOverview';
import FollowerGrowthChart from '../charts/FollowerGrowthChart';
import EngagementChart from '../charts/EngagementChart';
import TopPostsGrid from '../TopPostsGrid';

interface OverviewTabProps {
  dateRange: DateRange;
}

const OverviewTab: React.FC<OverviewTabProps> = ({ dateRange }) => {
  return (
    <div className="space-y-6">
      {/* Metrics Overview */}
      <MetricsOverview dateRange={dateRange} />
      
      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FollowerGrowthChart dateRange={dateRange} />
        <EngagementChart dateRange={dateRange} />
      </div>
      
      {/* Top Posts */}
      <TopPostsGrid dateRange={dateRange} />
    </div>
  );
};

export default OverviewTab;