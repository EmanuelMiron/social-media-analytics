import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import OverviewTab from './tabs/OverviewTab';
import AudienceTab from './tabs/AudienceTab';
import ContentTab from './tabs/ContentTab';
import EngagementTab from './tabs/EngagementTab';
import HashtagsTab from './tabs/HashtagsTab';
import ScheduleTab from './tabs/ScheduleTab';
import { DateRange } from '../types/analytics';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [dateRange, setDateRange] = useState<DateRange>('30d');

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab dateRange={dateRange} />;
      case 'audience':
        return <AudienceTab dateRange={dateRange} />;
      case 'content':
        return <ContentTab dateRange={dateRange} />;
      case 'engagement':
        return <EngagementTab dateRange={dateRange} />;
      case 'hashtags':
        return <HashtagsTab dateRange={dateRange} />;
      case 'schedule':
        return <ScheduleTab dateRange={dateRange} />;
      default:
        return <OverviewTab dateRange={dateRange} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-dark-bg">
      {/* Sidebar */}
      <div className={`${sidebarCollapsed ? 'w-16' : 'w-64'} transition-all duration-300 hidden lg:block`}>
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          isCollapsed={sidebarCollapsed}
        />
      </div>

      {/* Mobile Sidebar Overlay */}
      <div className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
        sidebarCollapsed ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}>
        <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setSidebarCollapsed(true)} />
        <div className={`absolute left-0 top-0 h-full w-64 transform transition-transform duration-300 ${
          sidebarCollapsed ? '-translate-x-full' : 'translate-x-0'
        }`}>
          <Sidebar
            activeTab={activeTab}
            onTabChange={(tab) => {
              setActiveTab(tab);
              setSidebarCollapsed(true); // Close sidebar on mobile after selection
            }}
            isCollapsed={false}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
        />
        
        <main className="flex-1 overflow-auto p-6 bg-gray-50 dark:bg-dark-bg">
          <div className="animate-fade-in">
            {renderActiveTab()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;