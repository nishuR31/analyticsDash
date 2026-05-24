import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TaskCard = ({ task, onToggleComplete, onEdit, onDelete, onReschedule, isSelected, onSelect }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-error border-error/20 bg-error/10';
      case 'medium': return 'text-warning border-warning/20 bg-warning/10';
      case 'low': return 'text-success border-success/20 bg-success/10';
      default: return 'text-text-secondary border-border bg-surface';
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      'work': 'bg-primary/20 text-primary border-primary/30',
      'personal': 'bg-secondary/20 text-secondary border-secondary/30',
      'health': 'bg-success/20 text-success border-success/30',
      'finance': 'bg-warning/20 text-warning border-warning/30',
      'learning': 'bg-accent/20 text-accent border-accent/30'
    };
    return colors?.[category] || 'bg-surface text-text-secondary border-border';
  };

  const formatDueDate = (date) => {
    const now = new Date();
    const dueDate = new Date(date);
    const diffTime = dueDate - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return 'Overdue';
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays <= 7) return `${diffDays} days`;
    return dueDate?.toLocaleDateString();
  };

  const isOverdue = new Date(task.dueDate) < new Date() && !task?.completed;

  return (
    <div className={`glass-morphism rounded-lg border transition-all duration-micro hover:shadow-md ${
      isSelected ? 'border-primary shadow-floating' : 'border-border'
    } ${task?.completed ? 'opacity-75' : ''}`}>
      {/* Main Task Content */}
      <div className="p-4">
        <div className="flex items-start space-x-3">
          {/* Checkbox */}
          <button
            onClick={() => onToggleComplete(task?.id)}
            className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-micro ${
              task?.completed 
                ? 'bg-primary border-primary' :'border-border hover:border-primary'
            }`}
          >
            {task?.completed && (
              <Icon name="Check" size={12} color="white" strokeWidth={3} />
            )}
          </button>

          {/* Task Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className={`font-body font-body-medium text-text-primary mb-1 ${
                  task?.completed ? 'line-through opacity-75' : ''
                }`}>
                  {task?.title}
                </h3>
                
                {task?.description && (
                  <p className={`text-sm text-text-secondary mb-2 ${
                    isExpanded ? '' : 'line-clamp-2'
                  }`}>
                    {task?.description}
                  </p>
                )}

                {/* Task Meta */}
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  {/* Priority Badge */}
                  <span className={`px-2 py-1 text-xs font-caption font-caption-medium rounded-full border ${
                    getPriorityColor(task?.priority)
                  }`}>
                    {task?.priority} priority
                  </span>

                  {/* Category Tag */}
                  <span className={`px-2 py-1 text-xs font-caption font-caption-medium rounded-full border ${
                    getCategoryColor(task?.category)
                  }`}>
                    {task?.category}
                  </span>

                  {/* Due Date */}
                  {task?.dueDate && (
                    <span className={`px-2 py-1 text-xs font-caption font-caption-medium rounded-full border flex items-center space-x-1 ${
                      isOverdue ? 'text-error border-error/20 bg-error/10' : 'text-text-secondary border-border bg-surface'
                    }`}>
                      <Icon name="Calendar" size={12} />
                      <span>{formatDueDate(task?.dueDate)}</span>
                    </span>
                  )}
                </div>

                {/* Progress Bar for Subtasks */}
                {task?.subtasks && task?.subtasks?.length > 0 && (
                  <div className="mb-2">
                    <div className="flex items-center justify-between text-xs text-text-secondary mb-1">
                      <span>Subtasks</span>
                      <span>{task?.completedSubtasks}/{task?.subtasks?.length}</span>
                    </div>
                    <div className="w-full bg-surface rounded-full h-1.5">
                      <div 
                        className="bg-primary h-1.5 rounded-full transition-all duration-micro"
                        style={{ width: `${(task?.completedSubtasks / task?.subtasks?.length) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>

              {/* Selection Checkbox */}
              <button
                onClick={() => onSelect(task?.id)}
                className={`flex-shrink-0 w-4 h-4 rounded border transition-all duration-micro ${
                  isSelected 
                    ? 'bg-primary border-primary' :'border-border hover:border-primary'
                }`}
              >
                {isSelected && (
                  <Icon name="Check" size={10} color="white" strokeWidth={3} />
                )}
              </button>
            </div>

            {/* Expanded Content */}
            {isExpanded && task?.subtasks && task?.subtasks?.length > 0 && (
              <div className="mt-3 space-y-2">
                {task?.subtasks?.map((subtask) => (
                  <div key={subtask?.id} className="flex items-center space-x-2 text-sm">
                    <div className={`w-3 h-3 rounded border flex items-center justify-center ${
                      subtask?.completed ? 'bg-primary border-primary' : 'border-border'
                    }`}>
                      {subtask?.completed && (
                        <Icon name="Check" size={8} color="white" strokeWidth={3} />
                      )}
                    </div>
                    <span className={`text-text-secondary ${
                      subtask?.completed ? 'line-through opacity-75' : ''
                    }`}>
                      {subtask?.title}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center space-x-2">
                {task?.description && (
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => setIsExpanded(!isExpanded)}
                    iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
                    iconPosition="right"
                    iconSize={14}
                  >
                    {isExpanded ? 'Less' : 'More'}
                  </Button>
                )}
                
                {task?.timeSpent && (
                  <span className="text-xs text-text-secondary flex items-center space-x-1">
                    <Icon name="Clock" size={12} />
                    <span>{task?.timeSpent}h</span>
                  </span>
                )}
              </div>

              <div className="flex items-center space-x-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onReschedule(task?.id)}
                  className="w-8 h-8"
                >
                  <Icon name="Calendar" size={14} className="text-text-secondary" />
                </Button>
                
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onEdit(task?.id)}
                  className="w-8 h-8"
                >
                  <Icon name="Edit" size={14} className="text-text-secondary" />
                </Button>
                
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onDelete(task?.id)}
                  className="w-8 h-8"
                >
                  <Icon name="Trash2" size={14} className="text-error" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;