import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const BottomTabNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isAuthPage = location.pathname === '/login-screen' || location.pathname === '/register-screen';

  const navigationItems = [
    {
      label: 'Tasks',
      path: '/todo-management',
      icon: 'CheckSquare',
      tooltip: 'Manage your tasks and projects'
    },
    {
      label: 'Timer',
      path: '/pomodoro-timer',
      icon: 'Timer',
      tooltip: 'Focus with Pomodoro technique'
    },
    {
      label: 'Analytics',
      path: '/analytics-dashboard',
      icon: 'BarChart3',
      tooltip: 'View productivity insights'
    },
    {
      label: 'Profile',
      path: '/user-profile',
      icon: 'User',
      tooltip: 'Account settings and preferences'
    }
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  if (isAuthPage) {
    return null;
  }

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-tabs glass-morphism border-t border-border safe-area-pb">
        <div className="flex items-center justify-around h-16 px-2">
          {navigationItems?.map((item) => {
            const isActive = location.pathname === item?.path;
            
            return (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`flex flex-col items-center justify-center flex-1 h-full space-y-1 transition-all duration-micro ${
                  isActive 
                    ? 'text-primary transform scale-105' 
                    : 'text-text-secondary hover:text-text-primary hover:scale-105'
                }`}
              >
                <div className={`relative ${isActive ? 'animate-breathe' : ''}`}>
                  <Icon 
                    name={item?.icon} 
                    size={22} 
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                  {isActive && (
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary rounded-full"></div>
                  )}
                </div>
                <span className={`text-xs font-caption font-caption-normal ${
                  isActive ? 'font-medium' : ''
                }`}>
                  {item?.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
      {/* Desktop Sidebar Navigation */}
      <nav className="hidden lg:flex lg:fixed lg:left-0 lg:top-16 lg:bottom-0 lg:w-64 lg:z-tabs glass-morphism border-r border-border">
        <div className="flex flex-col w-full p-6">
          <div className="space-y-2">
            {navigationItems?.map((item) => {
              const isActive = location.pathname === item?.path;
              
              return (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  title={item?.tooltip}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-micro ${
                    isActive 
                      ? 'bg-primary text-primary-foreground shadow-floating transform scale-105' 
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface hover:scale-105'
                  }`}
                >
                  <div className={`relative ${isActive ? 'animate-breathe' : ''}`}>
                    <Icon 
                      name={item?.icon} 
                      size={20} 
                      strokeWidth={isActive ? 2.5 : 2}
                    />
                  </div>
                  <span className={`font-body ${
                    isActive ? 'font-body-medium' : 'font-body-normal'
                  }`}>
                    {item?.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Desktop Footer */}
          <div className="mt-auto pt-6 border-t border-border">
            <div className="text-xs text-text-secondary text-center">
              <p className="font-caption font-caption-normal">PurpleTodo Pro</p>
              <p className="mt-1 opacity-75">v2.1.0</p>
            </div>
          </div>
        </div>
      </nav>
      {/* Content Spacer for Desktop */}
      <div className="hidden lg:block lg:w-64 lg:flex-shrink-0"></div>
    </>
  );
};

export default BottomTabNavigation;