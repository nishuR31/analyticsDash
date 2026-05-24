import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DetailedBreakdown = ({ data, type = 'category' }) => {
  const [sortBy, setSortBy] = useState('tasks');
  const [sortOrder, setSortOrder] = useState('desc');

  const sortedData = [...data]?.sort((a, b) => {
    const aValue = a?.[sortBy];
    const bValue = b?.[sortBy];
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    }
    return aValue < bValue ? 1 : -1;
  });

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const getProgressWidth = (value, max) => {
    return Math.min((value / max) * 100, 100);
  };

  const maxTasks = Math.max(...data?.map(item => item?.tasks));
  const maxTime = Math.max(...data?.map(item => item?.timeSpent));

  return (
    <div className="glass-morphism rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-heading font-heading-semibold text-text-primary">
          Detailed Breakdown by {type?.charAt(0)?.toUpperCase() + type?.slice(1)}
        </h3>
        <Button
          variant="outline"
          size="sm"
          iconName="Download"
          iconPosition="left"
          onClick={() => console.log('Export data')}
        >
          Export
        </Button>
      </div>
      {/* Table Header */}
      <div className="hidden sm:grid sm:grid-cols-4 gap-4 pb-3 border-b border-border mb-4">
        <button
          onClick={() => handleSort('name')}
          className="flex items-center space-x-1 text-left text-sm font-body font-body-medium text-text-secondary hover:text-text-primary transition-colors"
        >
          <span>{type?.charAt(0)?.toUpperCase() + type?.slice(1)}</span>
          <Icon 
            name={sortBy === 'name' ? (sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown') : 'ChevronsUpDown'} 
            size={14} 
          />
        </button>
        <button
          onClick={() => handleSort('tasks')}
          className="flex items-center space-x-1 text-left text-sm font-body font-body-medium text-text-secondary hover:text-text-primary transition-colors"
        >
          <span>Tasks</span>
          <Icon 
            name={sortBy === 'tasks' ? (sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown') : 'ChevronsUpDown'} 
            size={14} 
          />
        </button>
        <button
          onClick={() => handleSort('timeSpent')}
          className="flex items-center space-x-1 text-left text-sm font-body font-body-medium text-text-secondary hover:text-text-primary transition-colors"
        >
          <span>Time Spent</span>
          <Icon 
            name={sortBy === 'timeSpent' ? (sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown') : 'ChevronsUpDown'} 
            size={14} 
          />
        </button>
        <button
          onClick={() => handleSort('completionRate')}
          className="flex items-center space-x-1 text-left text-sm font-body font-body-medium text-text-secondary hover:text-text-primary transition-colors"
        >
          <span>Completion Rate</span>
          <Icon 
            name={sortBy === 'completionRate' ? (sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown') : 'ChevronsUpDown'} 
            size={14} 
          />
        </button>
      </div>
      {/* Table Body */}
      <div className="space-y-4">
        {sortedData?.map((item, index) => (
          <div key={index} className="bg-surface/50 rounded-lg p-4 hover:bg-surface/70 transition-colors">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              {/* Name */}
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${item?.color || 'bg-primary'}`}></div>
                <div>
                  <p className="font-body font-body-medium text-text-primary">{item?.name}</p>
                  <p className="text-xs text-text-secondary sm:hidden">
                    {item?.tasks} tasks • {formatTime(item?.timeSpent)} • {item?.completionRate}%
                  </p>
                </div>
              </div>

              {/* Tasks */}
              <div className="hidden sm:block">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-body font-body-medium text-text-primary">{item?.tasks}</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-micro"
                    style={{ width: `${getProgressWidth(item?.tasks, maxTasks)}%` }}
                  ></div>
                </div>
              </div>

              {/* Time Spent */}
              <div className="hidden sm:block">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-body font-body-medium text-text-primary">
                    {formatTime(item?.timeSpent)}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-secondary h-2 rounded-full transition-all duration-micro"
                    style={{ width: `${getProgressWidth(item?.timeSpent, maxTime)}%` }}
                  ></div>
                </div>
              </div>

              {/* Completion Rate */}
              <div className="hidden sm:block">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-body font-body-medium text-text-primary">
                    {item?.completionRate}%
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-accent h-2 rounded-full transition-all duration-micro"
                    style={{ width: `${item?.completionRate}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DetailedBreakdown;