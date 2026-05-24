import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ThemeSelector = ({ currentTheme, onThemeChange }) => {
  const [previewTheme, setPreviewTheme] = useState(null);

  const themes = [
    {
      id: 'dark-purple',
      name: 'Dark Purple',
      description: 'Professional dark theme with purple accents',
      primary: '#6B46C1',
      secondary: '#8B5CF6',
      background: '#0F0F23',
      surface: '#1E1B3A',
      isDefault: true
    },
    {
      id: 'midnight-blue',
      name: 'Midnight Blue',
      description: 'Deep blue theme for focused work',
      primary: '#1E40AF',
      secondary: '#3B82F6',
      background: '#0F172A',
      surface: '#1E293B'
    },
    {
      id: 'forest-green',
      name: 'Forest Green',
      description: 'Calming green theme for productivity',
      primary: '#059669',
      secondary: '#10B981',
      background: '#0F1419',
      surface: '#1F2937'
    },
    {
      id: 'sunset-orange',
      name: 'Sunset Orange',
      description: 'Warm orange theme for creativity',
      primary: '#EA580C',
      secondary: '#F97316',
      background: '#1C1917',
      surface: '#292524'
    }
  ];

  const handleThemePreview = (theme) => {
    setPreviewTheme(theme);
  };

  const handleThemeSelect = (theme) => {
    onThemeChange(theme);
    setPreviewTheme(null);
  };

  const clearPreview = () => {
    setPreviewTheme(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-heading font-heading-semibold text-text-primary mb-1">
            Theme Preferences
          </h3>
          <p className="text-sm text-text-secondary font-body font-body-normal">
            Customize your visual experience
          </p>
        </div>
        {previewTheme && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearPreview}
            iconName="X"
            iconPosition="left"
          >
            Clear Preview
          </Button>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {themes?.map((theme) => {
          const isActive = currentTheme === theme?.id;
          const isPreviewing = previewTheme?.id === theme?.id;
          
          return (
            <div
              key={theme?.id}
              className={`relative glass-morphism rounded-xl p-6 border-2 transition-all duration-micro cursor-pointer hover:scale-105 ${
                isActive 
                  ? 'border-primary shadow-floating' 
                  : isPreviewing
                  ? 'border-secondary shadow-md'
                  : 'border-transparent hover:border-border'
              }`}
              onClick={() => handleThemePreview(theme)}
            >
              {/* Theme Preview */}
              <div className="mb-4">
                <div 
                  className="w-full h-20 rounded-lg relative overflow-hidden"
                  style={{ backgroundColor: theme?.background }}
                >
                  <div 
                    className="absolute top-2 left-2 w-16 h-4 rounded"
                    style={{ backgroundColor: theme?.surface }}
                  ></div>
                  <div 
                    className="absolute top-2 right-2 w-8 h-8 rounded-full"
                    style={{ backgroundColor: theme?.primary }}
                  ></div>
                  <div 
                    className="absolute bottom-2 left-2 w-12 h-3 rounded"
                    style={{ backgroundColor: theme?.secondary }}
                  ></div>
                  <div 
                    className="absolute bottom-2 right-2 w-20 h-3 rounded"
                    style={{ backgroundColor: theme?.surface }}
                  ></div>
                </div>
              </div>
              {/* Theme Info */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-body font-body-medium text-text-primary">
                    {theme?.name}
                  </h4>
                  {theme?.isDefault && (
                    <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full font-caption font-caption-normal">
                      Default
                    </span>
                  )}
                </div>
                <p className="text-sm text-text-secondary font-caption font-caption-normal">
                  {theme?.description}
                </p>
              </div>
              {/* Color Palette */}
              <div className="flex space-x-2 mb-4">
                <div 
                  className="w-6 h-6 rounded-full border-2 border-white/20"
                  style={{ backgroundColor: theme?.primary }}
                  title="Primary Color"
                ></div>
                <div 
                  className="w-6 h-6 rounded-full border-2 border-white/20"
                  style={{ backgroundColor: theme?.secondary }}
                  title="Secondary Color"
                ></div>
                <div 
                  className="w-6 h-6 rounded-full border-2 border-white/20"
                  style={{ backgroundColor: theme?.background }}
                  title="Background Color"
                ></div>
                <div 
                  className="w-6 h-6 rounded-full border-2 border-white/20"
                  style={{ backgroundColor: theme?.surface }}
                  title="Surface Color"
                ></div>
              </div>
              {/* Action Buttons */}
              <div className="flex space-x-2">
                {!isActive && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                      e?.stopPropagation();
                      handleThemeSelect(theme);
                    }}
                    iconName="Check"
                    iconPosition="left"
                    className="flex-1"
                  >
                    Apply Theme
                  </Button>
                )}
                {isActive && (
                  <div className="flex-1 flex items-center justify-center text-sm text-primary font-body font-body-medium">
                    <Icon name="Check" size={16} className="mr-2" />
                    Active Theme
                  </div>
                )}
              </div>
              {/* Active Indicator */}
              {isActive && (
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center shadow-floating">
                  <Icon name="Check" size={14} color="white" />
                </div>
              )}
            </div>
          );
        })}
      </div>
      {/* Live Preview Notice */}
      {previewTheme && (
        <div className="glass-morphism rounded-lg p-4 border border-secondary/50">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-secondary/20 rounded-full flex items-center justify-center">
              <Icon name="Eye" size={16} className="text-secondary" />
            </div>
            <div>
              <p className="text-sm font-body font-body-medium text-text-primary">
                Previewing {previewTheme?.name}
              </p>
              <p className="text-xs text-text-secondary font-caption font-caption-normal">
                Click "Apply Theme" to make this your default theme
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ThemeSelector;