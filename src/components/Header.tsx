import React from 'react';
import { 
  Menu, 
  Bell, 
  Search, 
  Download,
  ChevronDown,
  Sun,
  Moon
} from 'lucide-react';
import { DateRange } from '../types/analytics';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  onToggleSidebar: () => void;
  dateRange: DateRange;
  onDateRangeChange: (range: DateRange) => void;
}

const Header: React.FC<HeaderProps> = ({ onToggleSidebar, dateRange, onDateRangeChange }) => {
  const { theme, toggleTheme } = useTheme();
  
  const dateRangeOptions = [
    { value: '7d' as DateRange, label: 'Last 7 days' },
    { value: '30d' as DateRange, label: 'Last 30 days' },
    { value: '90d' as DateRange, label: 'Last 90 days' },
    { value: 'custom' as DateRange, label: 'Custom range' },
  ];

  return (
    <header className="bg-white dark:bg-dark-bg border-b border-gray-200 dark:border-dark-border px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left side */}
        <div className="flex items-center space-x-4">
          <button
            onClick={onToggleSidebar}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-card transition-colors lg:hidden"
            aria-label="Toggle sidebar"
          >
            <Menu className="w-5 h-5 text-gray-600 dark:text-dark-text" />
          </button>
          
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-dark-text">Analytics Dashboard</h1>
            <p className="text-xs md:text-sm text-gray-500 dark:text-dark-text-secondary hidden sm:block">Track your Instagram performance</p>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-dark-text-secondary" />
            <input
              type="text"
              placeholder="Search analytics..."
              className="pl-10 pr-4 py-2 border border-gray-300 dark:border-dark-border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-dark-card text-gray-900 dark:text-dark-text"
            />
          </div>

          {/* Date Range Selector */}
          <div className="relative">
            <select
              value={dateRange}
              onChange={(e) => onDateRangeChange(e.target.value as DateRange)}
              className="appearance-none bg-white dark:bg-dark-card border border-gray-300 dark:border-dark-border rounded-lg px-4 py-2 pr-8 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-dark-text"
            >
              {dateRangeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-dark-text-secondary pointer-events-none" />
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-card transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5 text-gray-600 dark:text-dark-text" />
            ) : (
              <Sun className="w-5 h-5 text-gray-600 dark:text-dark-text" />
            )}
          </button>

          {/* Export Button */}
          <button 
            onClick={() => {
              // Mock export functionality
              const data = {
                exportDate: new Date().toISOString(),
                dateRange: dateRange,
                message: 'Analytics data exported successfully!'
              };
              
              // Create and download a mock JSON file
              const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `instagram-analytics-${dateRange}-${new Date().toISOString().split('T')[0]}.json`;
              document.body.appendChild(a);
              a.click();
              document.body.removeChild(a);
              URL.revokeObjectURL(url);
              
              // Show success message (you could use a toast library here)
              alert('Analytics data exported successfully!');
            }}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export</span>
          </button>

          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-card transition-colors">
            <Bell className="w-5 h-5 text-gray-600 dark:text-dark-text" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* User Profile */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">JD</span>
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium text-gray-900 dark:text-dark-text">John Doe</p>
              <p className="text-xs text-gray-500 dark:text-dark-text-secondary">@johndoe</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;