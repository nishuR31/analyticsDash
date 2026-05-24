import React from 'react';
import Icon from '../../../components/AppIcon';

const SessionStats = ({ stats, isCompact = false }) => {
  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const getStreakIcon = (streak) => {
    if (streak >= 7) return "Flame";
    if (streak >= 3) return "Zap";
    return "Target";
  };

  const getStreakColor = (streak) => {
    if (streak >= 7) return "text-error";
    if (streak >= 3) return "text-warning";
    return "text-primary";
  };

  if (isCompact) {
    return (
      <div className="glass-morphism rounded-xl p-4 border border-border">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-lg font-heading font-heading-semibold text-text-primary">
              {stats?.todayFocusTime}
            </div>
            <div className="text-xs text-text-secondary">
              Focus Time
            </div>
          </div>
          <div>
            <div className="text-lg font-heading font-heading-semibold text-text-primary">
              {stats?.completedSessions}
            </div>
            <div className="text-xs text-text-secondary">
              Sessions
            </div>
          </div>
          <div>
            <div className={`text-lg font-heading font-heading-semibold ${getStreakColor(stats?.currentStreak)}`}>
              {stats?.currentStreak}
            </div>
            <div className="text-xs text-text-secondary">
              Day Streak
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Today's Stats */}
      <div className="glass-morphism rounded-xl p-6 border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-heading font-heading-semibold text-text-primary">
            Today's Progress
          </h3>
          <div className="flex items-center space-x-2">
            <Icon name="Calendar" size={16} className="text-text-secondary" />
            <span className="text-sm text-text-secondary">
              {new Date()?.toLocaleDateString('en-US', { 
                weekday: 'short', 
                month: 'short', 
                day: 'numeric' 
              })}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-2 mx-auto">
              <Icon name="Clock" size={20} className="text-primary" />
            </div>
            <div className="text-xl font-heading font-heading-semibold text-text-primary">
              {formatTime(stats?.todayFocusTime)}
            </div>
            <div className="text-sm text-text-secondary">
              Focus Time
            </div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-secondary/10 mb-2 mx-auto">
              <Icon name="CheckCircle" size={20} className="text-secondary" />
            </div>
            <div className="text-xl font-heading font-heading-semibold text-text-primary">
              {stats?.completedSessions}
            </div>
            <div className="text-sm text-text-secondary">
              Sessions
            </div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-success/10 mb-2 mx-auto">
              <Icon name="Coffee" size={20} className="text-success" />
            </div>
            <div className="text-xl font-heading font-heading-semibold text-text-primary">
              {stats?.breaksTaken}
            </div>
            <div className="text-sm text-text-secondary">
              Breaks
            </div>
          </div>

          <div className="text-center">
            <div className={`flex items-center justify-center w-12 h-12 rounded-lg mb-2 mx-auto ${
              stats?.currentStreak >= 7 ? 'bg-error/10' : 
              stats?.currentStreak >= 3 ? 'bg-warning/10' : 'bg-primary/10'
            }`}>
              <Icon 
                name={getStreakIcon(stats?.currentStreak)} 
                size={20} 
                className={getStreakColor(stats?.currentStreak)} 
              />
            </div>
            <div className={`text-xl font-heading font-heading-semibold ${getStreakColor(stats?.currentStreak)}`}>
              {stats?.currentStreak}
            </div>
            <div className="text-sm text-text-secondary">
              Day Streak
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-text-secondary">Daily Goal Progress</span>
            <span className="text-sm font-medium text-text-primary">
              {stats?.completedSessions}/{stats?.dailyGoal} sessions
            </span>
          </div>
          <div className="w-full bg-surface rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500"
              style={{ 
                width: `${Math.min((stats?.completedSessions / stats?.dailyGoal) * 100, 100)}%` 
              }}
            ></div>
          </div>
        </div>
      </div>
      {/* Weekly Overview */}
      <div className="glass-morphism rounded-xl p-6 border border-border">
        <h3 className="text-lg font-heading font-heading-semibold text-text-primary mb-4">
          This Week
        </h3>
        
        <div className="grid grid-cols-7 gap-2 mb-4">
          {stats?.weeklyData?.map((day, index) => {
            const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            const isToday = index === new Date()?.getDay();
            const intensity = Math.min(day?.sessions / 8, 1); // Max 8 sessions for full intensity
            
            return (
              <div key={index} className="text-center">
                <div className="text-xs text-text-secondary mb-1">
                  {dayNames?.[index]}
                </div>
                <div 
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium transition-all duration-micro ${
                    isToday 
                      ? 'ring-2 ring-primary ring-offset-2 ring-offset-background' :''
                  }`}
                  style={{
                    backgroundColor: intensity > 0 
                      ? `rgba(107, 70, 193, ${0.2 + intensity * 0.6})` 
                      : 'rgba(255, 255, 255, 0.05)',
                    color: intensity > 0.5 ? 'white' : 'rgba(248, 250, 252, 0.7)'
                  }}
                >
                  {day?.sessions}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded bg-primary/20"></div>
            <span className="text-text-secondary">Less</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-text-secondary">More</span>
            <div className="w-3 h-3 rounded bg-primary"></div>
          </div>
        </div>
      </div>
      {/* Achievements */}
      <div className="glass-morphism rounded-xl p-6 border border-border">
        <h3 className="text-lg font-heading font-heading-semibold text-text-primary mb-4">
          Recent Achievements
        </h3>
        
        <div className="space-y-3">
          {stats?.achievements?.map((achievement, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 rounded-lg bg-surface/50">
              <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${achievement?.color}`}>
                <Icon name={achievement?.icon} size={18} color="white" />
              </div>
              <div className="flex-1">
                <div className="font-body font-body-medium text-text-primary">
                  {achievement?.title}
                </div>
                <div className="text-sm text-text-secondary">
                  {achievement?.description}
                </div>
              </div>
              <div className="text-xs text-text-secondary">
                {achievement?.date}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SessionStats;