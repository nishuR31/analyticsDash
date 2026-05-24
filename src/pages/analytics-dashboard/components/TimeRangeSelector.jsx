import React from 'react';
import Button from '../../../components/ui/Button';

const TimeRangeSelector = ({ selectedRange, onRangeChange, customDateRange, onCustomDateChange }) => {
  const timeRanges = [
    { id: 'today', label: 'Today', value: 'today' },
    { id: 'week', label: 'This Week', value: 'week' },
    { id: 'month', label: 'This Month', value: 'month' },
    { id: 'quarter', label: 'Quarter', value: 'quarter' },
    { id: 'year', label: 'Year', value: 'year' },
    { id: 'custom', label: 'Custom', value: 'custom' }
  ];

  return (
    <div className="glass-morphism rounded-xl p-6">
      <h3 className="text-lg font-heading font-heading-semibold text-text-primary mb-4">
        Time Period
      </h3>
      <div className="space-y-4">
        {/* Quick Range Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {timeRanges?.map((range) => (
            <Button
              key={range?.id}
              variant={selectedRange === range?.value ? 'default' : 'outline'}
              size="sm"
              onClick={() => onRangeChange(range?.value)}
              className="text-xs"
            >
              {range?.label}
            </Button>
          ))}
        </div>

        {/* Custom Date Range */}
        {selectedRange === 'custom' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-border">
            <div>
              <label className="block text-sm font-body font-body-medium text-text-primary mb-2">
                From Date
              </label>
              <input
                type="date"
                value={customDateRange?.from}
                onChange={(e) => onCustomDateChange({ ...customDateRange, from: e?.target?.value })}
                className="w-full px-3 py-2 bg-surface border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-body font-body-medium text-text-primary mb-2">
                To Date
              </label>
              <input
                type="date"
                value={customDateRange?.to}
                onChange={(e) => onCustomDateChange({ ...customDateRange, to: e?.target?.value })}
                className="w-full px-3 py-2 bg-surface border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TimeRangeSelector;