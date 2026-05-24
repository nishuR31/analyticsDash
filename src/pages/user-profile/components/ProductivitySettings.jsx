import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const ProductivitySettings = ({ settings, onSettingsUpdate }) => {
  const [localSettings, setLocalSettings] = useState(settings);
  const [hasChanges, setHasChanges] = useState(false);

  const pomodoroIntervals = [
    { value: '15', label: '15 minutes' },
    { value: '20', label: '20 minutes' },
    { value: '25', label: '25 minutes (Classic)' },
    { value: '30', label: '30 minutes' },
    { value: '45', label: '45 minutes' },
    { value: '60', label: '60 minutes' }
  ];

  const shortBreakOptions = [
    { value: '3', label: '3 minutes' },
    { value: '5', label: '5 minutes (Classic)' },
    { value: '10', label: '10 minutes' },
    { value: '15', label: '15 minutes' }
  ];

  const longBreakOptions = [
    { value: '15', label: '15 minutes (Classic)' },
    { value: '20', label: '20 minutes' },
    { value: '30', label: '30 minutes' },
    { value: '45', label: '45 minutes' }
  ];

  const workHourOptions = [
    { value: '6', label: '6 hours' },
    { value: '7', label: '7 hours' },
    { value: '8', label: '8 hours (Standard)' },
    { value: '9', label: '9 hours' },
    { value: '10', label: '10 hours' }
  ];

  const handleSettingChange = (key, value) => {
    setLocalSettings(prev => ({
      ...prev,
      [key]: value
    }));
    setHasChanges(true);
  };

  const handleSave = () => {
    onSettingsUpdate(localSettings);
    setHasChanges(false);
  };

  const handleReset = () => {
    setLocalSettings(settings);
    setHasChanges(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-heading font-heading-semibold text-text-primary mb-1">
          Productivity Settings
        </h3>
        <p className="text-sm text-text-secondary font-body font-body-normal">
          Configure your work preferences and goals
        </p>
      </div>
      {/* Pomodoro Timer Settings */}
      <div className="glass-morphism rounded-xl p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
            <Icon name="Timer" size={20} className="text-primary" />
          </div>
          <div>
            <h4 className="font-body font-body-semibold text-text-primary">
              Pomodoro Timer
            </h4>
            <p className="text-sm text-text-secondary font-caption font-caption-normal">
              Customize your focus intervals
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select
            label="Work Interval"
            description="Duration of focused work sessions"
            options={pomodoroIntervals}
            value={localSettings?.pomodoroInterval}
            onChange={(value) => handleSettingChange('pomodoroInterval', value)}
          />

          <Select
            label="Short Break"
            description="Break between work sessions"
            options={shortBreakOptions}
            value={localSettings?.shortBreak}
            onChange={(value) => handleSettingChange('shortBreak', value)}
          />

          <Select
            label="Long Break"
            description="Extended break after 4 sessions"
            options={longBreakOptions}
            value={localSettings?.longBreak}
            onChange={(value) => handleSettingChange('longBreak', value)}
          />

          <Input
            label="Sessions Until Long Break"
            type="number"
            min="2"
            max="8"
            value={localSettings?.sessionsUntilLongBreak}
            onChange={(e) => handleSettingChange('sessionsUntilLongBreak', e?.target?.value)}
            description="Number of work sessions before long break"
          />
        </div>

        <div className="mt-6 space-y-4">
          <Checkbox
            label="Auto-start breaks"
            description="Automatically start break timers"
            checked={localSettings?.autoStartBreaks}
            onChange={(e) => handleSettingChange('autoStartBreaks', e?.target?.checked)}
          />

          <Checkbox
            label="Auto-start work sessions"
            description="Automatically start work sessions after breaks"
            checked={localSettings?.autoStartWork}
            onChange={(e) => handleSettingChange('autoStartWork', e?.target?.checked)}
          />
        </div>
      </div>
      {/* Work Goals */}
      <div className="glass-morphism rounded-xl p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center">
            <Icon name="Target" size={20} className="text-secondary" />
          </div>
          <div>
            <h4 className="font-body font-body-semibold text-text-primary">
              Daily Goals
            </h4>
            <p className="text-sm text-text-secondary font-caption font-caption-normal">
              Set your productivity targets
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Daily Task Goal"
            type="number"
            min="1"
            max="50"
            value={localSettings?.dailyTaskGoal}
            onChange={(e) => handleSettingChange('dailyTaskGoal', e?.target?.value)}
            description="Number of tasks to complete daily"
          />

          <Select
            label="Target Work Hours"
            description="Daily work hour target"
            options={workHourOptions}
            value={localSettings?.targetWorkHours}
            onChange={(value) => handleSettingChange('targetWorkHours', value)}
          />

          <Input
            label="Weekly Pomodoro Goal"
            type="number"
            min="5"
            max="100"
            value={localSettings?.weeklyPomodoroGoal}
            onChange={(e) => handleSettingChange('weeklyPomodoroGoal', e?.target?.value)}
            description="Pomodoro sessions per week"
          />

          <Input
            label="Streak Goal"
            type="number"
            min="3"
            max="365"
            value={localSettings?.streakGoal}
            onChange={(e) => handleSettingChange('streakGoal', e?.target?.value)}
            description="Consecutive days target"
          />
        </div>
      </div>
      {/* Notification Preferences */}
      <div className="glass-morphism rounded-xl p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
            <Icon name="Bell" size={20} className="text-accent" />
          </div>
          <div>
            <h4 className="font-body font-body-semibold text-text-primary">
              Notifications
            </h4>
            <p className="text-sm text-text-secondary font-caption font-caption-normal">
              Control your alert preferences
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <Checkbox
            label="Task reminders"
            description="Get notified about upcoming due dates"
            checked={localSettings?.taskReminders}
            onChange={(e) => handleSettingChange('taskReminders', e?.target?.checked)}
          />

          <Checkbox
            label="Pomodoro notifications"
            description="Sound alerts for timer events"
            checked={localSettings?.pomodoroNotifications}
            onChange={(e) => handleSettingChange('pomodoroNotifications', e?.target?.checked)}
          />

          <Checkbox
            label="Daily summary"
            description="End-of-day productivity report"
            checked={localSettings?.dailySummary}
            onChange={(e) => handleSettingChange('dailySummary', e?.target?.checked)}
          />

          <Checkbox
            label="Achievement notifications"
            description="Celebrate completed goals and streaks"
            checked={localSettings?.achievementNotifications}
            onChange={(e) => handleSettingChange('achievementNotifications', e?.target?.checked)}
          />

          <Checkbox
            label="Weekly reports"
            description="Receive weekly productivity insights"
            checked={localSettings?.weeklyReports}
            onChange={(e) => handleSettingChange('weeklyReports', e?.target?.checked)}
          />
        </div>
      </div>
      {/* Save Actions */}
      {hasChanges && (
        <div className="glass-morphism rounded-xl p-4 border border-primary/50">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-3 sm:space-y-0">
            <div className="flex items-center space-x-3">
              <Icon name="AlertCircle" size={20} className="text-primary" />
              <div>
                <p className="text-sm font-body font-body-medium text-text-primary">
                  You have unsaved changes
                </p>
                <p className="text-xs text-text-secondary font-caption font-caption-normal">
                  Save your settings to apply changes
                </p>
              </div>
            </div>
            <div className="flex space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleReset}
                iconName="RotateCcw"
                iconPosition="left"
              >
                Reset
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={handleSave}
                iconName="Save"
                iconPosition="left"
              >
                Save Settings
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductivitySettings;