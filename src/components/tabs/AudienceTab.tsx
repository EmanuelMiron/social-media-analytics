import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Users, Globe, Calendar } from 'lucide-react';
import { DateRange } from '../../types/analytics';
import { mockAnalyticsData } from '../../data/mockData';

interface AudienceTabProps {
  dateRange: DateRange;
}

const AudienceTab: React.FC<AudienceTabProps> = () => {
  const { demographics, overview } = mockAnalyticsData;

  // Age groups data for pie chart
  const ageData = Object.entries(demographics.ageGroups).map(([age, percentage]) => ({
    name: age,
    value: percentage,
    count: Math.floor((overview.followers * percentage) / 100)
  }));

  // Gender data for pie chart
  const genderData = Object.entries(demographics.gender).map(([gender, percentage]) => ({
    name: gender.charAt(0).toUpperCase() + gender.slice(1),
    value: percentage,
    count: Math.floor((overview.followers * percentage) / 100)
  }));

  // Location data for bar chart
  const locationData = demographics.locations.slice(0, 8); // Top 8 countries

  const COLORS = {
    age: ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#06b6d4', '#84cc16'],
    gender: ['#3b82f6', '#ec4899', '#10b981'],
    location: '#3b82f6'
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white dark:bg-dark-card p-3 border border-gray-200 dark:border-dark-border rounded-lg shadow-lg">
          <p className="font-medium text-gray-900 dark:text-dark-text">{data.name}</p>
          <p className="text-sm text-gray-600 dark:text-dark-text-secondary">{data.value}% ({formatNumber(data.count)} followers)</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
              <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-dark-text-secondary">Total Followers</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">{formatNumber(overview.followers)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-50 dark:bg-green-900/30 rounded-lg">
              <Globe className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-dark-text-secondary">Countries</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">{demographics.locations.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
              <Calendar className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-dark-text-secondary">Most Active Age</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-dark-text">18-24</p>
            </div>
          </div>
        </div>
      </div>

      {/* Demographics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Age Distribution */}
        <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text mb-4">Age Distribution</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ageData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {ageData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS.age[index % COLORS.age.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {ageData.map((item, index) => (
              <div key={item.name} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: COLORS.age[index % COLORS.age.length] }}
                ></div>
                <span className="text-sm text-gray-600 dark:text-dark-text-secondary">{item.name}: {item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Gender Distribution */}
        <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text mb-4">Gender Distribution</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={genderData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {genderData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS.gender[index % COLORS.gender.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-1 gap-2 mt-4">
            {genderData.map((item, index) => (
              <div key={item.name} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: COLORS.gender[index % COLORS.gender.length] }}
                ></div>
                <span className="text-sm text-gray-600 dark:text-dark-text-secondary">{item.name}: {item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Locations */}
      <div className="bg-white dark:bg-dark-card rounded-lg p-6 shadow-sm border border-gray-200 dark:border-dark-border">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-dark-text mb-4">Top Locations</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={locationData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="dark:stroke-dark-border" />
              <XAxis 
                dataKey="country" 
                stroke="#6b7280"
                className="dark:stroke-dark-text-secondary"
                fontSize={12}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                stroke="#6b7280"
                className="dark:stroke-dark-text-secondary"
                fontSize={12}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip 
                formatter={(value: number) => [`${value}%`, 'Percentage']}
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
              <Bar 
                dataKey="percentage" 
                fill={COLORS.location}
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AudienceTab;