import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const TimerSettings = ({ 
  settings, 
  onSettingsChange, 
  isVisible, 
  onClose 
}) => {
  const [localSettings, setLocalSettings] = useState(settings);

  const presetOptions = [
    { value: 'classic', label: 'Classic Pomodoro', description: '25/5/15 minutes' },
    { value: 'extended', label: 'Extended Focus', description: '45/10/30 minutes' },
    { value: 'short', label: 'Quick Sessions', description: '15/3/15 minutes' },
    { value: 'custom', label: 'Custom', description: 'Set your own times' }
  ];

  const soundOptions = [
    { value: 'bell', label: 'Bell', description: 'Classic bell sound' },
    { value: 'chime', label: 'Chime', description: 'Soft chime' },
    { value: 'notification', label: 'Notification', description: 'System notification' },
    { value: 'none', label: 'Silent', description: 'No sound' }
  ];

  const ambientSounds = [
    { value: 'none', label: 'None', description: 'Silence' },
    { value: 'rain', label: 'Rain', description: 'Gentle rainfall' },
    { value: 'forest', label: 'Forest', description: 'Nature sounds' },
    { value: 'cafe', label: 'Café', description: 'Coffee shop ambiance' },
    { value: 'ocean', label: 'Ocean', description: 'Ocean waves' }
  ];

  const handlePresetChange = (preset) => {
    const presets = {
      classic: { workTime: 25, shortBreak: 5, longBreak: 15 },
      extended: { workTime: 45, shortBreak: 10, longBreak: 30 },
      short: { workTime: 15, shortBreak: 3, longBreak: 15 },
      custom: localSettings
    };

    if (preset !== 'custom') {
      setLocalSettings({
        ...localSettings,
        preset,
        ...presets?.[preset]
      });
    } else {
      setLocalSettings({
        ...localSettings,
        preset
      });
    }
  };

  const handleSave = () => {
    onSettingsChange(localSettings);
    onClose();
  };

  const handleReset = () => {
    const defaultSettings = {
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
    };
    setLocalSettings(defaultSettings);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-modal bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-morphism rounded-2xl border border-border">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary">
              <Icon name="Settings" size={20} color="white" />
            </div>
            <div>
              <h2 className="text-xl font-heading font-heading-semibold text-text-primary">
                Timer Settings
              </h2>
              <p className="text-sm text-text-secondary">
                Customize your focus sessions
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary"
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Timer Presets */}
          <div className="space-y-4">
            <h3 className="text-lg font-heading font-heading-medium text-text-primary">
              Timer Presets
            </h3>
            <Select
              options={presetOptions}
              value={localSettings?.preset}
              onChange={handlePresetChange}
              className="w-full"
            />
          </div>

          {/* Custom Time Settings */}
          {localSettings?.preset === 'custom' && (
            <div className="space-y-4">
              <h3 className="text-lg font-heading font-heading-medium text-text-primary">
                Custom Times
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  label="Work Time (minutes)"
                  type="number"
                  min="1"
                  max="120"
                  value={localSettings?.workTime}
                  onChange={(e) => setLocalSettings({
                    ...localSettings,
                    workTime: parseInt(e?.target?.value) || 25
                  })}
                />
                <Input
                  label="Short Break (minutes)"
                  type="number"
                  min="1"
                  max="60"
                  value={localSettings?.shortBreak}
                  onChange={(e) => setLocalSettings({
                    ...localSettings,
                    shortBreak: parseInt(e?.target?.value) || 5
                  })}
                />
                <Input
                  label="Long Break (minutes)"
                  type="number"
                  min="1"
                  max="120"
                  value={localSettings?.longBreak}
                  onChange={(e) => setLocalSettings({
                    ...localSettings,
                    longBreak: parseInt(e?.target?.value) || 15
                  })}
                />
              </div>
            </div>
          )}

          {/* Session Settings */}
          <div className="space-y-4">
            <h3 className="text-lg font-heading font-heading-medium text-text-primary">
              Session Settings
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Sessions until long break"
                type="number"
                min="2"
                max="10"
                value={localSettings?.sessionsUntilLongBreak}
                onChange={(e) => setLocalSettings({
                  ...localSettings,
                  sessionsUntilLongBreak: parseInt(e?.target?.value) || 4
                })}
              />
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-text-primary">
                    Auto-start breaks
                  </label>
                  <input
                    type="checkbox"
                    checked={localSettings?.autoStartBreaks}
                    onChange={(e) => setLocalSettings({
                      ...localSettings,
                      autoStartBreaks: e?.target?.checked
                    })}
                    className="w-4 h-4 text-primary bg-surface border-border rounded focus:ring-primary focus:ring-2"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-text-primary">
                    Auto-start pomodoros
                  </label>
                  <input
                    type="checkbox"
                    checked={localSettings?.autoStartPomodoros}
                    onChange={(e) => setLocalSettings({
                      ...localSettings,
                      autoStartPomodoros: e?.target?.checked
                    })}
                    className="w-4 h-4 text-primary bg-surface border-border rounded focus:ring-primary focus:ring-2"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Sound Settings */}
          <div className="space-y-4">
            <h3 className="text-lg font-heading font-heading-medium text-text-primary">
              Sound Settings
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Notification Sound"
                options={soundOptions}
                value={localSettings?.notificationSound}
                onChange={(value) => setLocalSettings({
                  ...localSettings,
                  notificationSound: value
                })}
              />
              <Input
                label="Sound Volume"
                type="range"
                min="0"
                max="100"
                value={localSettings?.soundVolume}
                onChange={(e) => setLocalSettings({
                  ...localSettings,
                  soundVolume: parseInt(e?.target?.value)
                })}
              />
            </div>
          </div>

          {/* Ambient Sounds */}
          <div className="space-y-4">
            <h3 className="text-lg font-heading font-heading-medium text-text-primary">
              Ambient Sounds
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Background Sound"
                options={ambientSounds}
                value={localSettings?.ambientSound}
                onChange={(value) => setLocalSettings({
                  ...localSettings,
                  ambientSound: value
                })}
              />
              <Input
                label="Ambient Volume"
                type="range"
                min="0"
                max="100"
                value={localSettings?.ambientVolume}
                onChange={(e) => setLocalSettings({
                  ...localSettings,
                  ambientVolume: parseInt(e?.target?.value)
                })}
                disabled={localSettings?.ambientSound === 'none'}
              />
            </div>
          </div>

          {/* Notifications */}
          <div className="space-y-4">
            <h3 className="text-lg font-heading font-heading-medium text-text-primary">
              Notifications
            </h3>
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-text-primary">
                  Show desktop notifications
                </label>
                <p className="text-xs text-text-secondary">
                  Get notified when sessions start and end
                </p>
              </div>
              <input
                type="checkbox"
                checked={localSettings?.showNotifications}
                onChange={(e) => setLocalSettings({
                  ...localSettings,
                  showNotifications: e?.target?.checked
                })}
                className="w-4 h-4 text-primary bg-surface border-border rounded focus:ring-primary focus:ring-2"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border">
          <Button
            variant="outline"
            onClick={handleReset}
            iconName="RotateCcw"
            iconPosition="left"
          >
            Reset to Default
          </Button>
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              variant="default"
              onClick={handleSave}
              iconName="Check"
              iconPosition="left"
            >
              Save Settings
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimerSettings;