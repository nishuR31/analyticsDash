import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import HeaderNavigation from '../../components/ui/HeaderNavigation';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import ProfileHeader from './components/ProfileHeader';
import ThemeSelector from './components/ThemeSelector';
import ProductivitySettings from './components/ProductivitySettings';
import SecuritySettings from './components/SecuritySettings';
import DataManagement from './components/DataManagement';
import Icon from '../../components/AppIcon';

const UserProfile = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [userProfile, setUserProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    joinDate: 'January 2024',
    stats: {
      tasksCompleted: 1247,
      currentStreak: 15
    }
  });

  const [currentTheme, setCurrentTheme] = useState('dark-purple');
  
  const [productivitySettings, setProductivitySettings] = useState({
    pomodoroInterval: '25',
    shortBreak: '5',
    longBreak: '15',
    sessionsUntilLongBreak: '4',
    autoStartBreaks: true,
    autoStartWork: false,
    dailyTaskGoal: '8',
    targetWorkHours: '8',
    weeklyPomodoroGoal: '35',
    streakGoal: '30',
    taskReminders: true,
    pomodoroNotifications: true,
    dailySummary: true,
    achievementNotifications: true,
    weeklyReports: false
  });

  const [securityData, setSecurityData] = useState({
    twoFactorEnabled: false,
    lastPasswordChange: '3 months ago',
    activeSessions: 3
  });

  const tabs = [
    {
      id: 'profile',
      label: 'Profile',
      icon: 'User',
      description: 'Personal information and account details'
    },
    {
      id: 'theme',
      label: 'Themes',
      icon: 'Palette',
      description: 'Customize your visual experience'
    },
    {
      id: 'productivity',
      label: 'Productivity',
      icon: 'Target',
      description: 'Configure work preferences and goals'
    },
    {
      id: 'security',
      label: 'Security',
      icon: 'Shield',
      description: 'Manage account security settings'
    },
    {
      id: 'data',
      label: 'Data',
      icon: 'Database',
      description: 'Export, backup, or delete your data'
    }
  ];

  useEffect(() => {
    // Simulate loading user preferences
    const savedTheme = localStorage.getItem('purpletodo-theme');
    if (savedTheme) {
      setCurrentTheme(savedTheme);
    }
  }, []);

  const handleProfileUpdate = (updatedProfile) => {
    setUserProfile(prev => ({
      ...prev,
      ...updatedProfile
    }));
    
    // Simulate API call
    console.log('Profile updated:', updatedProfile);
  };

  const handleThemeChange = (theme) => {
    setCurrentTheme(theme?.id);
    localStorage.setItem('purpletodo-theme', theme?.id);
    
    // Apply theme changes globally
    console.log('Theme changed to:', theme?.name);
  };

  const handleProductivitySettingsUpdate = (settings) => {
    setProductivitySettings(settings);
    
    // Simulate API call
    console.log('Productivity settings updated:', settings);
  };

  const handleSecurityUpdate = (updateData) => {
    switch (updateData?.type) {
      case 'password': console.log('Password updated');
        break;
      case 'twoFactor':
        setSecurityData(prev => ({
          ...prev,
          twoFactorEnabled: updateData?.enabled
        }));
        console.log('Two-factor authentication:', updateData?.enabled ? 'enabled' : 'disabled');
        break;
      case 'terminateSession': console.log('Session terminated:', updateData?.sessionId);
        break;
      case 'terminateAllSessions': console.log('All sessions terminated');
        break;
      default:
        break;
    }
  };

  const handleDataAction = (actionData) => {
    switch (actionData?.type) {
      case 'export':
        console.log('Data exported:', actionData?.data);
        break;
      case 'backup': console.log('Data backed up');
        break;
      case 'deleteAccount':
        console.log('Account deletion requested');
        // Redirect to login or show confirmation
        break;
      default:
        break;
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <ProfileHeader
            userProfile={userProfile}
            onProfileUpdate={handleProfileUpdate}
          />
        );
      case 'theme':
        return (
          <div className="glass-morphism rounded-2xl p-6">
            <ThemeSelector
              currentTheme={currentTheme}
              onThemeChange={handleThemeChange}
            />
          </div>
        );
      case 'productivity':
        return (
          <div className="glass-morphism rounded-2xl p-6">
            <ProductivitySettings
              settings={productivitySettings}
              onSettingsUpdate={handleProductivitySettingsUpdate}
            />
          </div>
        );
      case 'security':
        return (
          <div className="glass-morphism rounded-2xl p-6">
            <SecuritySettings
              securityData={securityData}
              onSecurityUpdate={handleSecurityUpdate}
            />
          </div>
        );
      case 'data':
        return (
          <div className="glass-morphism rounded-2xl p-6">
            <DataManagement
              onDataAction={handleDataAction}
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Helmet>
        <title>User Profile - PurpleTodo Pro</title>
        <meta name="description" content="Manage your account settings, preferences, and productivity configurations in PurpleTodo Pro." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <HeaderNavigation />
        
        <div className="flex">
          <BottomTabNavigation />
          
          <main className="flex-1 lg:ml-0 pb-20 lg:pb-8">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {/* Page Header */}
              <div className="mb-8">
                <h1 className="text-3xl font-heading font-heading-bold text-text-primary mb-2">
                  Account Settings
                </h1>
                <p className="text-text-secondary font-body font-body-normal">
                  Manage your profile, preferences, and account security
                </p>
              </div>

              <div className="lg:grid lg:grid-cols-12 lg:gap-8">
                {/* Desktop Sidebar Navigation */}
                <div className="hidden lg:block lg:col-span-3">
                  <div className="glass-morphism rounded-2xl p-6 sticky top-24">
                    <nav className="space-y-2">
                      {tabs?.map((tab) => (
                        <button
                          key={tab?.id}
                          onClick={() => setActiveTab(tab?.id)}
                          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-micro ${
                            activeTab === tab?.id
                              ? 'bg-primary text-primary-foreground shadow-floating transform scale-105'
                              : 'text-text-secondary hover:text-text-primary hover:bg-surface hover:scale-105'
                          }`}
                        >
                          <Icon 
                            name={tab?.icon} 
                            size={20} 
                            strokeWidth={activeTab === tab?.id ? 2.5 : 2}
                          />
                          <div>
                            <div className={`font-body ${
                              activeTab === tab?.id ? 'font-body-medium' : 'font-body-normal'
                            }`}>
                              {tab?.label}
                            </div>
                            <div className="text-xs opacity-75 font-caption font-caption-normal">
                              {tab?.description}
                            </div>
                          </div>
                        </button>
                      ))}
                    </nav>
                  </div>
                </div>

                {/* Mobile Tab Navigation */}
                <div className="lg:hidden mb-6">
                  <div className="glass-morphism rounded-2xl p-2">
                    <div className="flex space-x-1 overflow-x-auto">
                      {tabs?.map((tab) => (
                        <button
                          key={tab?.id}
                          onClick={() => setActiveTab(tab?.id)}
                          className={`flex-shrink-0 flex flex-col items-center space-y-1 px-4 py-3 rounded-lg transition-all duration-micro ${
                            activeTab === tab?.id
                              ? 'bg-primary text-primary-foreground shadow-floating'
                              : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                          }`}
                        >
                          <Icon 
                            name={tab?.icon} 
                            size={20} 
                            strokeWidth={activeTab === tab?.id ? 2.5 : 2}
                          />
                          <span className={`text-xs font-caption ${
                            activeTab === tab?.id ? 'font-caption-medium' : 'font-caption-normal'
                          }`}>
                            {tab?.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-9">
                  <div className="space-y-6">
                    {renderTabContent()}
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default UserProfile;