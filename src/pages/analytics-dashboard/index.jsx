import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import MetricsCard from './components/MetricsCard';
import CompletionChart from './components/CompletionChart';
import CategoryDistribution from './components/CategoryDistribution';
import ProductivityHeatmap from './components/ProductivityHeatmap';
import TimeRangeSelector from './components/TimeRangeSelector';
import DetailedBreakdown from './components/DetailedBreakdown';
import ExportOptions from './components/ExportOptions';

const AnalyticsDashboard = () => {
  const navigate = useNavigate();
  const [selectedTimeRange, setSelectedTimeRange] = useState('week');
  const [customDateRange, setCustomDateRange] = useState({
    from: '2025-01-01',
    to: '2025-01-07'
  });
  const [isLoading, setIsLoading] = useState(true);

  // Mock data
  const metricsData = [
    {
      title: 'Tasks Completed',
      value: '127',
      subtitle: 'This week',
      icon: 'CheckCircle',
      trend: 'up',
      trendValue: '+12%',
      color: 'success'
    },
    {
      title: 'Focus Time',
      value: '24.5h',
      subtitle: 'Total this week',
      icon: 'Clock',
      trend: 'up',
      trendValue: '+8%',
      color: 'primary'
    },
    {
      title: 'Completion Rate',
      value: '89%',
      subtitle: 'Average this week',
      icon: 'Target',
      trend: 'up',
      trendValue: '+5%',
      color: 'warning'
    },
    {
      title: 'Current Streak',
      value: '15',
      subtitle: 'Days active',
      icon: 'Flame',
      trend: 'up',
      trendValue: '+3',
      color: 'error'
    }
  ];

  const completionChartData = [
    { name: 'Mon', completed: 18, planned: 22 },
    { name: 'Tue', completed: 24, planned: 28 },
    { name: 'Wed', completed: 19, planned: 21 },
    { name: 'Thu', completed: 31, planned: 35 },
    { name: 'Fri', completed: 22, planned: 25 },
    { name: 'Sat', completed: 8, planned: 12 },
    { name: 'Sun', completed: 5, planned: 8 }
  ];

  const categoryData = [
    { name: 'Work', value: 45, total: 127 },
    { name: 'Personal', value: 32, total: 127 },
    { name: 'Learning', value: 28, total: 127 },
    { name: 'Health', value: 15, total: 127 },
    { name: 'Finance', value: 7, total: 127 }
  ];

  const heatmapData = [
    {
      day: 0, // Monday
      hours: [
        { hour: 9, intensity: 0.8 },
        { hour: 10, intensity: 0.9 },
        { hour: 11, intensity: 0.7 },
        { hour: 14, intensity: 0.6 },
        { hour: 15, intensity: 0.8 },
        { hour: 16, intensity: 0.5 }
      ]
    },
    {
      day: 1, // Tuesday
      hours: [
        { hour: 8, intensity: 0.4 },
        { hour: 9, intensity: 0.9 },
        { hour: 10, intensity: 1.0 },
        { hour: 11, intensity: 0.8 },
        { hour: 13, intensity: 0.3 },
        { hour: 14, intensity: 0.7 },
        { hour: 15, intensity: 0.9 }
      ]
    },
    {
      day: 2, // Wednesday
      hours: [
        { hour: 9, intensity: 0.6 },
        { hour: 10, intensity: 0.8 },
        { hour: 11, intensity: 0.5 },
        { hour: 14, intensity: 0.4 },
        { hour: 15, intensity: 0.7 }
      ]
    },
    {
      day: 3, // Thursday
      hours: [
        { hour: 8, intensity: 0.5 },
        { hour: 9, intensity: 1.0 },
        { hour: 10, intensity: 0.9 },
        { hour: 11, intensity: 0.8 },
        { hour: 14, intensity: 0.8 },
        { hour: 15, intensity: 0.9 },
        { hour: 16, intensity: 0.6 }
      ]
    },
    {
      day: 4, // Friday
      hours: [
        { hour: 9, intensity: 0.7 },
        { hour: 10, intensity: 0.8 },
        { hour: 11, intensity: 0.6 },
        { hour: 14, intensity: 0.5 },
        { hour: 15, intensity: 0.4 }
      ]
    },
    {
      day: 5, // Saturday
      hours: [
        { hour: 10, intensity: 0.3 },
        { hour: 11, intensity: 0.4 },
        { hour: 15, intensity: 0.2 }
      ]
    },
    {
      day: 6, // Sunday
      hours: [
        { hour: 11, intensity: 0.2 },
        { hour: 15, intensity: 0.3 },
        { hour: 16, intensity: 0.2 }
      ]
    }
  ];

  const breakdownData = [
    {
      name: 'Work Projects',
      tasks: 45,
      timeSpent: 1080, // minutes
      completionRate: 92,
      color: 'bg-primary'
    },
    {
      name: 'Personal Tasks',
      tasks: 32,
      timeSpent: 480,
      completionRate: 87,
      color: 'bg-secondary'
    },
    {
      name: 'Learning Goals',
      tasks: 28,
      timeSpent: 720,
      completionRate: 85,
      color: 'bg-accent'
    },
    {
      name: 'Health & Fitness',
      tasks: 15,
      timeSpent: 300,
      completionRate: 95,
      color: 'bg-green-500'
    },
    {
      name: 'Financial Planning',
      tasks: 7,
      timeSpent: 120,
      completionRate: 100,
      color: 'bg-blue-500'
    }
  ];

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleTimeRangeChange = (range) => {
    setSelectedTimeRange(range);
    // In a real app, this would trigger data refetch
    console.log('Time range changed to:', range);
  };

  const handleCustomDateChange = (dateRange) => {
    setCustomDateRange(dateRange);
    console.log('Custom date range:', dateRange);
  };

  const handleExport = (exportData) => {
    console.log('Exporting analytics data:', exportData);
    // Mock export process
    setTimeout(() => {
      alert(`${exportData?.format?.toUpperCase()} export completed successfully!`);
    }, 1000);
  };

  const handleNavigateToTasks = () => {
    navigate('/todo-management');
  };

  const handleNavigateToTimer = () => {
    navigate('/pomodoro-timer');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-text-secondary font-body font-body-normal">Loading analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20 lg:pb-8">
      {/* Header */}
      <div className="sticky top-16 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div>
              <h1 className="text-2xl font-heading font-heading-bold text-text-primary">
                Analytics Dashboard
              </h1>
              <p className="text-text-secondary font-body font-body-normal mt-1">
                Track your productivity and performance insights
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                iconName="BarChart3"
                iconPosition="left"
                onClick={handleNavigateToTasks}
              >
                View Tasks
              </Button>
              <ExportOptions onExport={handleExport} />
            </div>
          </div>
        </div>
      </div>
      <div className="px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* Time Range Selector */}
        <TimeRangeSelector
          selectedRange={selectedTimeRange}
          onRangeChange={handleTimeRangeChange}
          customDateRange={customDateRange}
          onCustomDateChange={handleCustomDateChange}
        />

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metricsData?.map((metric, index) => (
            <MetricsCard key={index} {...metric} />
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CompletionChart 
            data={completionChartData} 
            timeRange={selectedTimeRange}
          />
          <CategoryDistribution data={categoryData} />
        </div>

        {/* Productivity Heatmap */}
        <ProductivityHeatmap data={heatmapData} />

        {/* Detailed Breakdown */}
        <DetailedBreakdown data={breakdownData} type="category" />

        {/* Quick Actions */}
        <div className="glass-morphism rounded-xl p-6">
          <h3 className="text-lg font-heading font-heading-semibold text-text-primary mb-4">
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Button
              variant="outline"
              fullWidth
              iconName="Plus"
              iconPosition="left"
              onClick={handleNavigateToTasks}
              className="justify-start"
            >
              Create New Task
            </Button>
            <Button
              variant="outline"
              fullWidth
              iconName="Timer"
              iconPosition="left"
              onClick={handleNavigateToTimer}
              className="justify-start"
            >
              Start Focus Session
            </Button>
            <Button
              variant="outline"
              fullWidth
              iconName="Calendar"
              iconPosition="left"
              onClick={() => console.log('View calendar')}
              className="justify-start"
            >
              View Calendar
            </Button>
          </div>
        </div>

        {/* Insights & Recommendations */}
        <div className="glass-morphism rounded-xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Icon name="Lightbulb" size={24} className="text-accent" />
            <h3 className="text-lg font-heading font-heading-semibold text-text-primary">
              Productivity Insights
            </h3>
          </div>
          <div className="space-y-4">
            <div className="bg-surface/50 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-body font-body-medium text-text-primary">
                    Peak Productivity Hours
                  </p>
                  <p className="text-xs text-text-secondary mt-1">
                    You're most productive between 9-11 AM. Consider scheduling important tasks during this time.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-surface/50 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-amber-400 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-body font-body-medium text-text-primary">
                    Weekend Activity
                  </p>
                  <p className="text-xs text-text-secondary mt-1">
                    Your weekend productivity is 40% lower. Consider lighter tasks or rest periods.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-surface/50 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-body font-body-medium text-text-primary">
                    Task Completion Streak
                  </p>
                  <p className="text-xs text-text-secondary mt-1">
                    You're on a 15-day streak! Keep up the momentum to reach your 30-day goal.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;