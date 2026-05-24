import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import HeaderNavigation from '../../components/ui/HeaderNavigation';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import TimerDisplay from './components/TimerDisplay';
import TaskSelector from './components/TaskSelector';
import TimerSettings from './components/TimerSettings';
import SessionStats from './components/SessionStats';
import SessionHistory from './components/SessionHistory';

const PomodoroTimer = () => {
  // Timer state
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [totalTime, setTotalTime] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionType, setSessionType] = useState('work'); // work, shortBreak, longBreak
  const [sessionCount, setSessionCount] = useState(0);
  
  // UI state
  const [activeTab, setActiveTab] = useState('timer'); // timer, stats, history
  const [showSettings, setShowSettings] = useState(false);
  const [selectedTask, setSelectedTask] = useState('');
  const [timeSpentOnTask, setTimeSpentOnTask] = useState(0);
  
  // Settings state
  const [settings, setSettings] = useState({
    preset: 'classic',
    workTime: 25,
    shortBreak: 5,
    longBreak: 15,
    sessionsUntilLongBreak: 4,
    autoStartBreaks: true,
    autoStartPomodoros: false,
    notificationSound: 'bell',
    soundVolume: 50,
    ambientSound: 'none',
    ambientVolume: 30,
    showNotifications: true
  });

  // Mock data
  const [stats] = useState({
    todayFocusTime: 180, // minutes
    completedSessions: 6,
    breaksTaken: 5,
    currentStreak: 12,
    dailyGoal: 8,
    weeklyData: [
      { sessions: 4 }, // Sunday
      { sessions: 8 }, // Monday
      { sessions: 6 }, // Tuesday
      { sessions: 7 }, // Wednesday
      { sessions: 5 }, // Thursday
      { sessions: 8 }, // Friday
      { sessions: 6 }  // Saturday (today)
    ],
    achievements: [
      {
        title: 'Focus Master',
        description: 'Completed 50 focus sessions',
        icon: 'Trophy',
        color: 'bg-gradient-to-br from-warning to-accent',
        date: '2 days ago'
      },
      {
        title: 'Consistency King',
        description: '7-day focus streak',
        icon: 'Flame',
        color: 'bg-gradient-to-br from-error to-destructive',
        date: '1 week ago'
      },
      {
        title: 'Time Tracker',
        description: 'Logged 20 hours this month',
        icon: 'Clock',
        color: 'bg-gradient-to-br from-primary to-secondary',
        date: '2 weeks ago'
      }
    ]
  });

  const [sessionHistory] = useState([
    {
      type: 'work',
      duration: 1500, // 25 minutes in seconds
      taskName: 'Complete project proposal',
      startTime: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      completed: true
    },
    {
      type: 'shortBreak',
      duration: 300, // 5 minutes
      startTime: new Date(Date.now() - 2.5 * 60 * 60 * 1000),
      completed: true
    },
    {
      type: 'work',
      duration: 1200, // 20 minutes (interrupted)
      taskName: 'Review code changes',
      startTime: new Date(Date.now() - 4 * 60 * 60 * 1000),
      completed: false
    },
    {
      type: 'work',
      duration: 1500,
      taskName: 'Update documentation',
      startTime: new Date(Date.now() - 6 * 60 * 60 * 1000),
      completed: true
    },
    {
      type: 'longBreak',
      duration: 900, // 15 minutes
      startTime: new Date(Date.now() - 7 * 60 * 60 * 1000),
      completed: true
    }
  ]);

  const intervalRef = useRef(null);

  // Timer logic
  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleSessionComplete();
            return 0;
          }
          return prev - 1;
        });
        
        // Track time spent on selected task
        if (selectedTask && sessionType === 'work') {
          setTimeSpentOnTask(prev => prev + 1);
        }
      }, 1000);
    } else {
      clearInterval(intervalRef?.current);
    }

    return () => clearInterval(intervalRef?.current);
  }, [isRunning, timeLeft, selectedTask, sessionType]);

  const handleSessionComplete = () => {
    setIsRunning(false);
    
    // Play notification sound
    if (settings?.showNotifications) {
      if (Notification.permission === 'granted') {
        new Notification('Pomodoro Timer', {
          body: sessionType === 'work' ? 'Focus session complete! Time for a break.' : 'Break time over! Ready to focus?',
          icon: '/favicon.ico'
        });
      }
    }

    // Auto-start next session
    if (sessionType === 'work') {
      setSessionCount(prev => prev + 1);
      const nextSessionType = (sessionCount + 1) % settings?.sessionsUntilLongBreak === 0 ? 'longBreak' : 'shortBreak';
      const nextDuration = nextSessionType === 'longBreak' ? settings?.longBreak * 60 : settings?.shortBreak * 60;
      
      setSessionType(nextSessionType);
      setTimeLeft(nextDuration);
      setTotalTime(nextDuration);
      
      if (settings?.autoStartBreaks) {
        setIsRunning(true);
      }
    } else {
      setSessionType('work');
      const workDuration = settings?.workTime * 60;
      setTimeLeft(workDuration);
      setTotalTime(workDuration);
      
      if (settings?.autoStartPomodoros) {
        setIsRunning(true);
      }
    }
  };

  const handleStart = () => {
    setIsRunning(true);
    
    // Request notification permission
    if (settings?.showNotifications && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    const duration = sessionType === 'work' ? settings?.workTime * 60 : 
                    sessionType === 'shortBreak' ? settings?.shortBreak * 60 : 
                    settings?.longBreak * 60;
    setTimeLeft(duration);
    setTotalTime(duration);
  };

  const handleSettingsChange = (newSettings) => {
    setSettings(newSettings);
    
    // Update current session if not running
    if (!isRunning) {
      const duration = sessionType === 'work' ? newSettings?.workTime * 60 : 
                      sessionType === 'shortBreak' ? newSettings?.shortBreak * 60 : 
                      newSettings?.longBreak * 60;
      setTimeLeft(duration);
      setTotalTime(duration);
    }
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear all session history? This action cannot be undone.')) {
      // In a real app, this would clear the history from the backend
      console.log('History cleared');
    }
  };

  const tabItems = [
    { id: 'timer', label: 'Timer', icon: 'Timer' },
    { id: 'stats', label: 'Stats', icon: 'BarChart3' },
    { id: 'history', label: 'History', icon: 'Clock' }
  ];

  return (
    <>
      <Helmet>
        <title>Pomodoro Timer - PurpleTodo Pro</title>
        <meta name="description" content="Focus with the Pomodoro technique. Track your productivity sessions and manage tasks efficiently." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <HeaderNavigation />
        
        <main className="lg:ml-64 pb-20 lg:pb-8">
          <div className="max-w-6xl mx-auto p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-heading font-heading-bold text-text-primary mb-2">
                  Pomodoro Timer
                </h1>
                <p className="text-text-secondary">
                  Focus with the proven Pomodoro technique
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={() => setShowSettings(true)}
                  iconName="Settings"
                  iconPosition="left"
                  className="hidden sm:flex"
                >
                  Settings
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowSettings(true)}
                  className="sm:hidden"
                >
                  <Icon name="Settings" size={20} />
                </Button>
              </div>
            </div>

            {/* Mobile Tab Navigation */}
            <div className="lg:hidden mb-6">
              <div className="flex items-center space-x-1 p-1 glass-morphism rounded-lg border border-border">
                {tabItems?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-micro ${
                      activeTab === tab?.id
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                    }`}
                  >
                    <Icon name={tab?.icon} size={16} />
                    <span>{tab?.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Timer Section */}
              <div className={`lg:col-span-2 space-y-8 ${activeTab !== 'timer' ? 'hidden lg:block' : ''}`}>
                {/* Timer Display */}
                <div className="flex justify-center">
                  <TimerDisplay
                    timeLeft={timeLeft}
                    totalTime={totalTime}
                    isRunning={isRunning}
                    sessionType={sessionType}
                    onStart={handleStart}
                    onPause={handlePause}
                    onReset={handleReset}
                  />
                </div>

                {/* Task Selection */}
                <TaskSelector
                  selectedTask={selectedTask}
                  onTaskSelect={setSelectedTask}
                  timeSpent={timeSpentOnTask}
                />

                {/* Quick Stats - Mobile Only */}
                <div className="lg:hidden">
                  <SessionStats stats={stats} isCompact={true} />
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Desktop Tab Navigation */}
                <div className="hidden lg:block">
                  <div className="space-y-2">
                    {tabItems?.map((tab) => (
                      <button
                        key={tab?.id}
                        onClick={() => setActiveTab(tab?.id)}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-micro ${
                          activeTab === tab?.id
                            ? 'bg-primary text-primary-foreground shadow-floating'
                            : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                        }`}
                      >
                        <Icon name={tab?.icon} size={18} />
                        <span className="font-body font-body-medium">{tab?.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tab Content */}
                <div className={`${activeTab !== 'stats' ? 'hidden lg:block' : ''}`}>
                  {activeTab === 'stats' && (
                    <SessionStats stats={stats} />
                  )}
                </div>

                <div className={`${activeTab !== 'history' ? 'hidden lg:block' : ''}`}>
                  {activeTab === 'history' && (
                    <SessionHistory 
                      sessions={sessionHistory}
                      onClearHistory={handleClearHistory}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>

        <BottomTabNavigation />

        {/* Settings Modal */}
        <TimerSettings
          settings={settings}
          onSettingsChange={handleSettingsChange}
          isVisible={showSettings}
          onClose={() => setShowSettings(false)}
        />
      </div>
    </>
  );
};

export default PomodoroTimer;