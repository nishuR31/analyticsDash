import React from 'react';
import Icon from '../../../components/AppIcon';

const ProductivityHeatmap = ({ data }) => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = Array.from({ length: 24 }, (_, i) => i);

  const getIntensity = (day, hour) => {
    const dayData = data?.find(d => d?.day === day);
    if (!dayData) return 0;
    const hourData = dayData?.hours?.find(h => h?.hour === hour);
    return hourData ? hourData?.intensity : 0;
  };

  const getIntensityColor = (intensity) => {
    if (intensity === 0) return 'bg-surface';
    if (intensity <= 0.25) return 'bg-primary/20';
    if (intensity <= 0.5) return 'bg-primary/40';
    if (intensity <= 0.75) return 'bg-primary/60';
    return 'bg-primary/80';
  };

  const formatHour = (hour) => {
    if (hour === 0) return '12 AM';
    if (hour === 12) return '12 PM';
    if (hour < 12) return `${hour} AM`;
    return `${hour - 12} PM`;
  };

  return (
    <div className="glass-morphism rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-heading font-heading-semibold text-text-primary">
          Focus Time Heatmap
        </h3>
        <Icon name="Clock" size={20} className="text-text-secondary" />
      </div>
      <div className="space-y-4">
        {/* Legend */}
        <div className="flex items-center justify-between text-xs text-text-secondary">
          <span>Less</span>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 rounded-sm bg-surface"></div>
            <div className="w-3 h-3 rounded-sm bg-primary/20"></div>
            <div className="w-3 h-3 rounded-sm bg-primary/40"></div>
            <div className="w-3 h-3 rounded-sm bg-primary/60"></div>
            <div className="w-3 h-3 rounded-sm bg-primary/80"></div>
          </div>
          <span>More</span>
        </div>

        {/* Heatmap Grid */}
        <div className="overflow-x-auto">
          <div className="min-w-full">
            {/* Hour labels */}
            <div className="flex mb-2">
              <div className="w-12"></div>
              {[0, 6, 12, 18]?.map(hour => (
                <div key={hour} className="flex-1 text-xs text-text-secondary text-center">
                  {formatHour(hour)}
                </div>
              ))}
            </div>

            {/* Days and cells */}
            {days?.map((day, dayIndex) => (
              <div key={day} className="flex items-center mb-1">
                <div className="w-12 text-xs text-text-secondary pr-2">{day}</div>
                <div className="flex-1 flex space-x-1">
                  {hours?.map(hour => (
                    <div
                      key={`${day}-${hour}`}
                      className={`w-3 h-3 rounded-sm ${getIntensityColor(getIntensity(dayIndex, hour))} hover:scale-110 transition-transform duration-micro cursor-pointer`}
                      title={`${day} ${formatHour(hour)}: ${Math.round(getIntensity(dayIndex, hour) * 100)}% productive`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-xs text-text-secondary font-caption font-caption-normal">
          Hover over cells to see detailed productivity data
        </div>
      </div>
    </div>
  );
};

export default ProductivityHeatmap;