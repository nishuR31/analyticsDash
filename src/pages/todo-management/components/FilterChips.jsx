import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FilterChips = ({ activeFilters, onFilterChange, taskCounts }) => {
  const filterOptions = [
    {
      key: 'status',
      label: 'Status',
      icon: 'CheckCircle',
      options: [
        { value: 'all', label: 'All Tasks', count: taskCounts?.all },
        { value: 'pending', label: 'Pending', count: taskCounts?.pending },
        { value: 'completed', label: 'Completed', count: taskCounts?.completed },
        { value: 'overdue', label: 'Overdue', count: taskCounts?.overdue }
      ]
    },
    {
      key: 'priority',
      label: 'Priority',
      icon: 'AlertTriangle',
      options: [
        { value: 'all', label: 'All Priorities', count: taskCounts?.all },
        { value: 'high', label: 'High', count: taskCounts?.high },
        { value: 'medium', label: 'Medium', count: taskCounts?.medium },
        { value: 'low', label: 'Low', count: taskCounts?.low }
      ]
    },
    {
      key: 'category',
      label: 'Category',
      icon: 'Tag',
      options: [
        { value: 'all', label: 'All Categories', count: taskCounts?.all },
        { value: 'work', label: 'Work', count: taskCounts?.work },
        { value: 'personal', label: 'Personal', count: taskCounts?.personal },
        { value: 'health', label: 'Health', count: taskCounts?.health },
        { value: 'finance', label: 'Finance', count: taskCounts?.finance },
        { value: 'learning', label: 'Learning', count: taskCounts?.learning }
      ]
    },
    {
      key: 'dueDate',
      label: 'Due Date',
      icon: 'Calendar',
      options: [
        { value: 'all', label: 'All Dates', count: taskCounts?.all },
        { value: 'today', label: 'Today', count: taskCounts?.today },
        { value: 'tomorrow', label: 'Tomorrow', count: taskCounts?.tomorrow },
        { value: 'thisWeek', label: 'This Week', count: taskCounts?.thisWeek },
        { value: 'nextWeek', label: 'Next Week', count: taskCounts?.nextWeek }
      ]
    }
  ];

  const getFilterColor = (filterKey, value) => {
    if (activeFilters?.[filterKey] === value) {
      switch (filterKey) {
        case 'status':
          return value === 'completed' ? 'bg-success text-success-foreground border-success' :
                 value === 'overdue' ? 'bg-error text-error-foreground border-error' :
                 'bg-primary text-primary-foreground border-primary';
        case 'priority':
          return value === 'high' ? 'bg-error text-error-foreground border-error' :
                 value === 'medium' ? 'bg-warning text-warning-foreground border-warning' :
                 value === 'low' ? 'bg-success text-success-foreground border-success' :
                 'bg-primary text-primary-foreground border-primary';
        case 'category':
          return 'bg-secondary text-secondary-foreground border-secondary';
        case 'dueDate':
          return 'bg-accent text-accent-foreground border-accent';
        default:
          return 'bg-primary text-primary-foreground border-primary';
      }
    }
    return 'bg-surface text-text-secondary border-border hover:bg-muted hover:text-text-primary';
  };

  const clearAllFilters = () => {
    onFilterChange({
      status: 'all',
      priority: 'all',
      category: 'all',
      dueDate: 'all'
    });
  };

  const hasActiveFilters = Object.values(activeFilters)?.some(filter => filter !== 'all');

  return (
    <div className="space-y-4">
      {/* Filter Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-body font-body-medium text-text-primary flex items-center space-x-2">
          <Icon name="Filter" size={16} />
          <span>Filters</span>
        </h3>
        
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="xs"
            onClick={clearAllFilters}
            iconName="X"
            iconPosition="left"
            iconSize={12}
          >
            Clear All
          </Button>
        )}
      </div>
      {/* Filter Chips */}
      <div className="space-y-3">
        {filterOptions?.map((filterGroup) => (
          <div key={filterGroup?.key} className="space-y-2">
            <div className="flex items-center space-x-2">
              <Icon name={filterGroup?.icon} size={14} className="text-text-secondary" />
              <span className="text-xs font-caption font-caption-medium text-text-secondary uppercase tracking-wide">
                {filterGroup?.label}
              </span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {filterGroup?.options?.map((option) => (
                <button
                  key={option?.value}
                  onClick={() => onFilterChange({
                    ...activeFilters,
                    [filterGroup?.key]: option?.value
                  })}
                  className={`px-3 py-1.5 text-xs font-caption font-caption-medium rounded-full border transition-all duration-micro hover:scale-105 ${
                    getFilterColor(filterGroup?.key, option?.value)
                  }`}
                >
                  <span className="flex items-center space-x-1">
                    <span>{option?.label}</span>
                    {option?.count !== undefined && (
                      <span className="bg-black/20 px-1.5 py-0.5 rounded-full text-xs">
                        {option?.count}
                      </span>
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      {/* Active Filters Summary */}
      {hasActiveFilters && (
        <div className="pt-3 border-t border-border">
          <div className="flex flex-wrap gap-2">
            {Object.entries(activeFilters)?.map(([key, value]) => {
              if (value === 'all') return null;
              
              const filterGroup = filterOptions?.find(f => f?.key === key);
              const option = filterGroup?.options?.find(o => o?.value === value);
              
              if (!option) return null;
              
              return (
                <div
                  key={`${key}-${value}`}
                  className="flex items-center space-x-1 px-2 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs"
                >
                  <Icon name={filterGroup?.icon} size={10} />
                  <span>{option?.label}</span>
                  <button
                    onClick={() => onFilterChange({
                      ...activeFilters,
                      [key]: 'all'
                    })}
                    className="hover:bg-primary/20 rounded-full p-0.5 transition-colors duration-micro"
                  >
                    <Icon name="X" size={8} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterChips;