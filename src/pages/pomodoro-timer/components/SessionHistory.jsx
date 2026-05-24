import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SessionHistory = ({ sessions, onClearHistory }) => {
  const [filter, setFilter] = useState('all'); // all, today, week, month
  const [sortBy, setSortBy] = useState('recent'); // recent, duration, task

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    
    if (hours > 0) {
      return `${hours}h ${remainingMinutes}m`;
    }
    return `${minutes}m`;
  };

  const formatDate = (date) => {
    const now = new Date();
    const sessionDate = new Date(date);
    const diffInHours = (now - sessionDate) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor((now - sessionDate) / (1000 * 60));
      return `${diffInMinutes}m ago`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else {
      return sessionDate?.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  };

  const getSessionTypeIcon = (type) => {
    switch (type) {
      case 'work':
        return 'Clock';
      case 'shortBreak':
        return 'Coffee';
      case 'longBreak':
        return 'Pause';
      default:
        return 'Clock';
    }
  };

  const getSessionTypeColor = (type) => {
    switch (type) {
      case 'work':
        return 'text-primary';
      case 'shortBreak':
        return 'text-success';
      case 'longBreak':
        return 'text-warning';
      default:
        return 'text-primary';
    }
  };

  const getSessionTypeLabel = (type) => {
    switch (type) {
      case 'work':
        return 'Focus';
      case 'shortBreak':
        return 'Short Break';
      case 'longBreak':
        return 'Long Break';
      default:
        return 'Focus';
    }
  };

  const filterSessions = (sessions) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    return sessions?.filter(session => {
      const sessionDate = new Date(session.startTime);
      
      switch (filter) {
        case 'today':
          return sessionDate >= today;
        case 'week':
          return sessionDate >= weekAgo;
        case 'month':
          return sessionDate >= monthAgo;
        default:
          return true;
      }
    });
  };

  const sortSessions = (sessions) => {
    return [...sessions]?.sort((a, b) => {
      switch (sortBy) {
        case 'duration':
          return b?.duration - a?.duration;
        case 'task':
          return (a?.taskName || '')?.localeCompare(b?.taskName || '');
        default: // recent
          return new Date(b.startTime) - new Date(a.startTime);
      }
    });
  };

  const filteredAndSortedSessions = sortSessions(filterSessions(sessions));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-heading font-heading-semibold text-text-primary">
          Session History
        </h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearHistory}
          iconName="Trash2"
          iconPosition="left"
          className="text-text-secondary hover:text-error"
        >
          Clear History
        </Button>
      </div>
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-text-secondary">Filter:</span>
          <div className="flex items-center space-x-1">
            {[
              { value: 'all', label: 'All' },
              { value: 'today', label: 'Today' },
              { value: 'week', label: 'Week' },
              { value: 'month', label: 'Month' }
            ]?.map((option) => (
              <button
                key={option?.value}
                onClick={() => setFilter(option?.value)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors duration-micro ${
                  filter === option?.value
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-surface text-text-secondary hover:text-text-primary hover:bg-muted'
                }`}
              >
                {option?.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-sm text-text-secondary">Sort:</span>
          <div className="flex items-center space-x-1">
            {[
              { value: 'recent', label: 'Recent' },
              { value: 'duration', label: 'Duration' },
              { value: 'task', label: 'Task' }
            ]?.map((option) => (
              <button
                key={option?.value}
                onClick={() => setSortBy(option?.value)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-colors duration-micro ${
                  sortBy === option?.value
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-surface text-text-secondary hover:text-text-primary hover:bg-muted'
                }`}
              >
                {option?.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* Sessions List */}
      <div className="glass-morphism rounded-xl border border-border">
        {filteredAndSortedSessions?.length === 0 ? (
          <div className="p-8 text-center">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-surface mb-4 mx-auto">
              <Icon name="Clock" size={24} className="text-text-secondary" />
            </div>
            <h4 className="text-lg font-heading font-heading-medium text-text-primary mb-2">
              No sessions found
            </h4>
            <p className="text-text-secondary">
              {filter === 'all' ?'Start your first focus session to see history here'
                : `No sessions found for the selected ${filter} period`
              }
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filteredAndSortedSessions?.map((session, index) => (
              <div key={index} className="p-4 hover:bg-surface/30 transition-colors duration-micro">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-lg bg-surface ${getSessionTypeColor(session?.type)}`}>
                      <Icon 
                        name={getSessionTypeIcon(session?.type)} 
                        size={18} 
                      />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-body font-body-medium text-text-primary">
                          {getSessionTypeLabel(session?.type)}
                        </span>
                        <span className="text-sm text-text-secondary">
                          {formatTime(session?.duration)}
                        </span>
                      </div>
                      {session?.taskName && (
                        <div className="text-sm text-text-secondary">
                          {session?.taskName}
                        </div>
                      )}
                      <div className="text-xs text-text-secondary">
                        {formatDate(session?.startTime)}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {session?.completed ? (
                      <div className="flex items-center space-x-1 text-success">
                        <Icon name="CheckCircle" size={16} />
                        <span className="text-xs">Completed</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-1 text-warning">
                        <Icon name="AlertCircle" size={16} />
                        <span className="text-xs">Interrupted</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Summary */}
      {filteredAndSortedSessions?.length > 0 && (
        <div className="glass-morphism rounded-xl p-4 border border-border">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-heading font-heading-semibold text-text-primary">
                {filteredAndSortedSessions?.length}
              </div>
              <div className="text-xs text-text-secondary">
                Total Sessions
              </div>
            </div>
            <div>
              <div className="text-lg font-heading font-heading-semibold text-text-primary">
                {formatTime(filteredAndSortedSessions?.reduce((total, session) => total + session?.duration, 0))}
              </div>
              <div className="text-xs text-text-secondary">
                Total Time
              </div>
            </div>
            <div>
              <div className="text-lg font-heading font-heading-semibold text-success">
                {Math.round((filteredAndSortedSessions?.filter(s => s?.completed)?.length / filteredAndSortedSessions?.length) * 100)}%
              </div>
              <div className="text-xs text-text-secondary">
                Completion Rate
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SessionHistory;