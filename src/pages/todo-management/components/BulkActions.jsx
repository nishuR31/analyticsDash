import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BulkActions = ({ selectedTasks, onBulkAction, onClearSelection }) => {
  const selectedCount = selectedTasks?.length;

  if (selectedCount === 0) return null;

  const bulkActions = [
    {
      key: 'complete',
      label: 'Mark Complete',
      icon: 'CheckCircle',
      variant: 'success',
      action: () => onBulkAction('complete', selectedTasks)
    },
    {
      key: 'incomplete',
      label: 'Mark Incomplete',
      icon: 'Circle',
      variant: 'outline',
      action: () => onBulkAction('incomplete', selectedTasks)
    },
    {
      key: 'highPriority',
      label: 'High Priority',
      icon: 'AlertTriangle',
      variant: 'warning',
      action: () => onBulkAction('priority', selectedTasks, 'high')
    },
    {
      key: 'lowPriority',
      label: 'Low Priority',
      icon: 'Minus',
      variant: 'outline',
      action: () => onBulkAction('priority', selectedTasks, 'low')
    },
    {
      key: 'delete',
      label: 'Delete',
      icon: 'Trash2',
      variant: 'destructive',
      action: () => onBulkAction('delete', selectedTasks)
    }
  ];

  return (
    <div className="fixed bottom-20 lg:bottom-6 left-4 right-4 lg:left-auto lg:right-6 lg:w-auto z-floating">
      <div className="glass-morphism rounded-2xl p-4 shadow-floating border border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-sm font-body font-body-medium text-primary-foreground">
                {selectedCount}
              </span>
            </div>
            <span className="text-sm font-body font-body-medium text-text-primary">
              {selectedCount} task{selectedCount > 1 ? 's' : ''} selected
            </span>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onClearSelection}
            className="w-8 h-8"
          >
            <Icon name="X" size={16} className="text-text-secondary" />
          </Button>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {bulkActions?.slice(0, 4)?.map((action) => (
              <Button
                key={action?.key}
                variant={action?.variant}
                size="sm"
                onClick={action?.action}
                iconName={action?.icon}
                iconPosition="left"
                iconSize={14}
                fullWidth
              >
                {action?.label}
              </Button>
            ))}
          </div>
          
          <div className="mt-2">
            <Button
              variant="destructive"
              size="sm"
              onClick={bulkActions?.find(a => a?.key === 'delete')?.action}
              iconName="Trash2"
              iconPosition="left"
              iconSize={14}
              fullWidth
            >
              Delete Selected
            </Button>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:flex lg:items-center lg:space-x-2">
          {bulkActions?.map((action) => (
            <Button
              key={action?.key}
              variant={action?.variant}
              size="sm"
              onClick={action?.action}
              iconName={action?.icon}
              iconPosition="left"
              iconSize={14}
            >
              {action?.label}
            </Button>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="mt-4 pt-4 border-t border-border">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-xs text-text-secondary">Selected</div>
              <div className="text-sm font-body font-body-medium text-text-primary">{selectedCount}</div>
            </div>
            <div>
              <div className="text-xs text-text-secondary">Action</div>
              <div className="text-sm font-body font-body-medium text-text-primary">Bulk Edit</div>
            </div>
            <div>
              <div className="text-xs text-text-secondary">Status</div>
              <div className="text-sm font-body font-body-medium text-primary">Ready</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkActions;