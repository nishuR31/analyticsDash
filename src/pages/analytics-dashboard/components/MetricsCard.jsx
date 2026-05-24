import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsCard = ({ title, value, subtitle, icon, trend, trendValue, color = 'primary' }) => {
  const colorClasses = {
    primary: 'from-primary to-secondary',
    success: 'from-green-500 to-emerald-500',
    warning: 'from-amber-500 to-orange-500',
    error: 'from-red-500 to-pink-500'
  };

  const trendColor = trend === 'up' ? 'text-green-400' : trend === 'down' ? 'text-red-400' : 'text-text-secondary';
  const trendIcon = trend === 'up' ? 'TrendingUp' : trend === 'down' ? 'TrendingDown' : 'Minus';

  return (
    <div className="glass-morphism rounded-xl p-6 hover:scale-105 transition-all duration-micro">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${colorClasses?.[color]} flex items-center justify-center shadow-floating`}>
          <Icon name={icon} size={24} color="white" strokeWidth={2.5} />
        </div>
        {trend && (
          <div className={`flex items-center space-x-1 ${trendColor}`}>
            <Icon name={trendIcon} size={16} />
            <span className="text-sm font-body font-body-medium">{trendValue}</span>
          </div>
        )}
      </div>
      <div className="space-y-2">
        <h3 className="text-2xl font-heading font-heading-bold text-text-primary">{value}</h3>
        <p className="text-sm font-body font-body-medium text-text-primary">{title}</p>
        {subtitle && (
          <p className="text-xs text-text-secondary font-caption font-caption-normal">{subtitle}</p>
        )}
      </div>
    </div>
  );
};

export default MetricsCard;