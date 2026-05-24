import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';

const TaskSelector = ({ selectedTask, onTaskSelect, timeSpent }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Mock tasks data
  const mockTasks = [
    {
      value: 'task-1',
      label: 'Complete project proposal',
      description: 'High priority - Due today',
      category: 'Work',
      priority: 'high'
    },
    {
      value: 'task-2',
      label: 'Review code changes',
      description: 'Medium priority - Due tomorrow',
      category: 'Development',
      priority: 'medium'
    },
    {
      value: 'task-3',
      label: 'Update documentation',
      description: 'Low priority - Due next week',
      category: 'Documentation',
      priority: 'low'
    },
    {
      value: 'task-4',
      label: 'Team meeting preparation',
      description: 'High priority - Due today',
      category: 'Meetings',
      priority: 'high'
    },
    {
      value: 'task-5',
      label: 'Client presentation slides',
      description: 'High priority - Due tomorrow',
      category: 'Presentations',
      priority: 'high'
    }
  ];

  const formatTimeSpent = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-error';
      case 'medium':
        return 'text-warning';
      case 'low':
        return 'text-success';
      default:
        return 'text-text-secondary';
    }
  };

  const selectedTaskData = mockTasks?.find(task => task?.value === selectedTask);

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="glass-morphism rounded-xl p-6 border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-heading font-heading-semibold text-text-primary">
            Active Task
          </h3>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center justify-center w-8 h-8 rounded-lg bg-surface border border-border text-text-secondary hover:text-text-primary transition-colors duration-micro"
          >
            <Icon 
              name={isExpanded ? "ChevronUp" : "ChevronDown"} 
              size={16} 
            />
          </button>
        </div>

        {/* Task Selection */}
        <div className="mb-4">
          <Select
            placeholder="Select a task to focus on"
            options={mockTasks}
            value={selectedTask}
            onChange={onTaskSelect}
            searchable
            className="mb-3"
          />
        </div>

        {/* Selected Task Info */}
        {selectedTaskData && (
          <div className="space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-body font-body-medium text-text-primary mb-1">
                  {selectedTaskData?.label}
                </h4>
                <p className="text-sm text-text-secondary mb-2">
                  {selectedTaskData?.description}
                </p>
                <div className="flex items-center space-x-3">
                  <span className="inline-flex items-center px-2 py-1 rounded-md bg-surface text-xs font-medium text-text-secondary">
                    {selectedTaskData?.category}
                  </span>
                  <span className={`text-xs font-medium ${getPriorityColor(selectedTaskData?.priority)}`}>
                    {selectedTaskData?.priority?.charAt(0)?.toUpperCase() + selectedTaskData?.priority?.slice(1)} Priority
                  </span>
                </div>
              </div>
            </div>

            {/* Time Tracking */}
            <div className="flex items-center justify-between pt-3 border-t border-border">
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} className="text-text-secondary" />
                <span className="text-sm text-text-secondary">Time spent today:</span>
              </div>
              <span className="text-sm font-medium text-primary">
                {formatTimeSpent(timeSpent)}
              </span>
            </div>
          </div>
        )}

        {/* Expanded Stats */}
        {isExpanded && selectedTaskData && (
          <div className="mt-4 pt-4 border-t border-border space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-lg font-heading font-heading-semibold text-text-primary">
                  3
                </div>
                <div className="text-xs text-text-secondary">
                  Sessions Today
                </div>
              </div>
              <div className="text-center">
                <div className="text-lg font-heading font-heading-semibold text-text-primary">
                  85%
                </div>
                <div className="text-xs text-text-secondary">
                  Focus Rate
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-center space-x-2 text-xs text-text-secondary">
              <Icon name="Target" size={12} />
              <span>Goal: 4 sessions today</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskSelector;