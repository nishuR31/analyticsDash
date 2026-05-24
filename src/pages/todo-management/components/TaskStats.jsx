import React from 'react';
import Icon from '../../../components/AppIcon';

const TaskStats = ({ tasks }) => {
  const totalTasks = tasks?.length;
  const completedTasks = tasks?.filter(task => task?.completed)?.length;
  const pendingTasks = totalTasks - completedTasks;
  const overdueTasks = tasks?.filter(task => 
    !task?.completed && task?.dueDate && new Date(task.dueDate) < new Date()
  )?.length;
  
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  
  const highPriorityTasks = tasks?.filter(task => 
    !task?.completed && task?.priority === 'high'
  )?.length;

  const todayTasks = tasks?.filter(task => {
    if (!task?.dueDate) return false;
    const today = new Date();
    const taskDate = new Date(task.dueDate);
    return taskDate?.toDateString() === today?.toDateString();
  })?.length;

  const stats = [
    {
      label: 'Total Tasks',
      value: totalTasks,
      icon: 'CheckSquare',
      color: 'text-text-primary',
      bgColor: 'bg-surface'
    },
    {
      label: 'Completed',
      value: completedTasks,
      icon: 'CheckCircle',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      label: 'Pending',
      value: pendingTasks,
      icon: 'Clock',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      label: 'Overdue',
      value: overdueTasks,
      icon: 'AlertTriangle',
      color: 'text-error',
      bgColor: 'bg-error/10'
    },
    {
      label: 'High Priority',
      value: highPriorityTasks,
      icon: 'Zap',
      color: 'text-error',
      bgColor: 'bg-error/10'
    },
    {
      label: 'Due Today',
      value: todayTasks,
      icon: 'Calendar',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    }
  ];

  return (
    <div className="space-y-4">
      {/* Completion Rate */}
      <div className="glass-morphism rounded-lg p-4 border border-border">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-body font-body-medium text-text-primary">
            Completion Rate
          </h3>
          <span className="text-lg font-heading font-heading-semibold text-primary">
            {completionRate}%
          </span>
        </div>
        
        <div className="w-full bg-surface rounded-full h-2 mb-2">
          <div 
            className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${completionRate}%` }}
          ></div>
        </div>
        
        <div className="flex justify-between text-xs text-text-secondary">
          <span>{completedTasks} completed</span>
          <span>{totalTasks} total</span>
        </div>
      </div>
      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {stats?.map((stat) => (
          <div
            key={stat?.label}
            className={`glass-morphism rounded-lg p-3 border border-border ${stat?.bgColor} hover:scale-105 transition-transform duration-micro`}
          >
            <div className="flex items-center space-x-2 mb-2">
              <div className={`w-8 h-8 rounded-lg ${stat?.bgColor} flex items-center justify-center`}>
                <Icon name={stat?.icon} size={16} className={stat?.color} />
              </div>
              <div className="flex-1 min-w-0">
                <div className={`text-xl font-heading font-heading-bold ${stat?.color}`}>
                  {stat?.value}
                </div>
              </div>
            </div>
            <div className="text-xs text-text-secondary font-caption font-caption-normal">
              {stat?.label}
            </div>
          </div>
        ))}
      </div>
      {/* Quick Insights */}
      <div className="glass-morphism rounded-lg p-4 border border-border">
        <h3 className="text-sm font-body font-body-medium text-text-primary mb-3 flex items-center space-x-2">
          <Icon name="TrendingUp" size={16} />
          <span>Quick Insights</span>
        </h3>
        
        <div className="space-y-2 text-xs text-text-secondary">
          {completionRate >= 80 && (
            <div className="flex items-center space-x-2 text-success">
              <Icon name="CheckCircle" size={12} />
              <span>Great job! You're highly productive today.</span>
            </div>
          )}
          
          {overdueTasks > 0 && (
            <div className="flex items-center space-x-2 text-error">
              <Icon name="AlertTriangle" size={12} />
              <span>You have {overdueTasks} overdue task{overdueTasks > 1 ? 's' : ''}.</span>
            </div>
          )}
          
          {highPriorityTasks > 0 && (
            <div className="flex items-center space-x-2 text-warning">
              <Icon name="Zap" size={12} />
              <span>{highPriorityTasks} high priority task{highPriorityTasks > 1 ? 's' : ''} need attention.</span>
            </div>
          )}
          
          {todayTasks > 0 && (
            <div className="flex items-center space-x-2 text-accent">
              <Icon name="Calendar" size={12} />
              <span>{todayTasks} task{todayTasks > 1 ? 's' : ''} due today.</span>
            </div>
          )}
          
          {completionRate === 100 && totalTasks > 0 && (
            <div className="flex items-center space-x-2 text-success">
              <Icon name="Trophy" size={12} />
              <span>Perfect! All tasks completed! 🎉</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskStats;