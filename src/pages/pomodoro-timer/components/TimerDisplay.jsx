import React from 'react';
import Icon from '../../../components/AppIcon';

const TimerDisplay = ({ 
  timeLeft, 
  totalTime, 
  isRunning, 
  sessionType, 
  onStart, 
  onPause, 
  onReset 
}) => {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins?.toString()?.padStart(2, '0')}:${secs?.toString()?.padStart(2, '0')}`;
  };

  const progress = ((totalTime - timeLeft) / totalTime) * 100;
  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const getSessionColor = () => {
    switch (sessionType) {
      case 'work':
        return '#6B46C1'; // violet-700
      case 'shortBreak':
        return '#10B981'; // emerald-500
      case 'longBreak':
        return '#F59E0B'; // amber-500
      default:
        return '#6B46C1';
    }
  };

  const getSessionLabel = () => {
    switch (sessionType) {
      case 'work':
        return 'Focus Time';
      case 'shortBreak':
        return 'Short Break';
      case 'longBreak':
        return 'Long Break';
      default:
        return 'Focus Time';
    }
  };

  return (
    <div className="flex flex-col items-center space-y-8">
      {/* Session Type Indicator */}
      <div className="text-center">
        <div 
          className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium"
          style={{ 
            backgroundColor: `${getSessionColor()}20`,
            color: getSessionColor()
          }}
        >
          <div 
            className="w-2 h-2 rounded-full mr-2"
            style={{ backgroundColor: getSessionColor() }}
          ></div>
          {getSessionLabel()}
        </div>
      </div>

      {/* Circular Timer */}
      <div className="relative">
        <svg className="w-64 h-64 transform -rotate-90" viewBox="0 0 256 256">
          {/* Background Circle */}
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="8"
            fill="none"
          />
          {/* Progress Circle */}
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke={getSessionColor()}
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-in-out"
            style={{
              filter: 'drop-shadow(0 0 8px rgba(107, 70, 193, 0.3))'
            }}
          />
        </svg>
        
        {/* Timer Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-5xl md:text-6xl font-mono font-bold text-text-primary mb-2">
            {formatTime(timeLeft)}
          </div>
          <div className="text-text-secondary text-sm">
            {isRunning ? 'In Progress' : 'Paused'}
          </div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center space-x-4">
        <button
          onClick={onReset}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-surface border border-border text-text-secondary hover:text-text-primary hover:bg-muted transition-all duration-micro"
        >
          <Icon name="RotateCcw" size={20} />
        </button>

        <button
          onClick={isRunning ? onPause : onStart}
          className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary text-white shadow-floating hover:shadow-lg transform hover:scale-105 transition-all duration-micro"
        >
          <Icon 
            name={isRunning ? "Pause" : "Play"} 
            size={24} 
            strokeWidth={2.5}
            className={isRunning ? "" : "ml-1"}
          />
        </button>

        <button
          onClick={() => {/* Skip functionality */}}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-surface border border-border text-text-secondary hover:text-text-primary hover:bg-muted transition-all duration-micro"
        >
          <Icon name="SkipForward" size={20} />
        </button>
      </div>
    </div>
  );
};

export default TimerDisplay;