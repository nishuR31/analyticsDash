import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const SecuritySettings = ({ securityData, onSecurityUpdate }) => {
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordErrors, setPasswordErrors] = useState({});
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(securityData?.twoFactorEnabled);
  const [isLoading, setIsLoading] = useState(false);

  const activeSessions = [
    {
      id: 1,
      device: 'MacBook Pro',
      browser: 'Chrome 120.0',
      location: 'New York, NY',
      lastActive: '2 minutes ago',
      current: true,
      ip: '192.168.1.100'
    },
    {
      id: 2,
      device: 'iPhone 15 Pro',
      browser: 'Safari Mobile',
      location: 'New York, NY',
      lastActive: '1 hour ago',
      current: false,
      ip: '192.168.1.101'
    },
    {
      id: 3,
      device: 'Windows PC',
      browser: 'Edge 120.0',
      location: 'Boston, MA',
      lastActive: '2 days ago',
      current: false,
      ip: '10.0.0.50'
    }
  ];

  const handlePasswordChange = (field, value) => {
    setPasswordForm(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear specific error when user starts typing
    if (passwordErrors?.[field]) {
      setPasswordErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validatePasswordForm = () => {
    const errors = {};
    
    if (!passwordForm?.currentPassword) {
      errors.currentPassword = 'Current password is required';
    }
    
    if (!passwordForm?.newPassword) {
      errors.newPassword = 'New password is required';
    } else if (passwordForm?.newPassword?.length < 8) {
      errors.newPassword = 'Password must be at least 8 characters';
    }
    
    if (!passwordForm?.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password';
    } else if (passwordForm?.newPassword !== passwordForm?.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    
    return errors;
  };

  const handlePasswordSubmit = async (e) => {
    e?.preventDefault();
    const errors = validatePasswordForm();
    
    if (Object.keys(errors)?.length > 0) {
      setPasswordErrors(errors);
      return;
    }
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      onSecurityUpdate({
        type: 'password',
        data: passwordForm
      });
      setPasswordForm({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setShowPasswordForm(false);
      setIsLoading(false);
    }, 2000);
  };

  const handleTwoFactorToggle = async (enabled) => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setTwoFactorEnabled(enabled);
      onSecurityUpdate({
        type: 'twoFactor',
        enabled
      });
      setIsLoading(false);
    }, 1500);
  };

  const handleTerminateSession = (sessionId) => {
    onSecurityUpdate({
      type: 'terminateSession',
      sessionId
    });
  };

  const handleTerminateAllSessions = () => {
    onSecurityUpdate({
      type: 'terminateAllSessions'
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-heading font-heading-semibold text-text-primary mb-1">
          Security Settings
        </h3>
        <p className="text-sm text-text-secondary font-body font-body-normal">
          Manage your account security and privacy
        </p>
      </div>
      {/* Password Management */}
      <div className="glass-morphism rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
              <Icon name="Lock" size={20} className="text-primary" />
            </div>
            <div>
              <h4 className="font-body font-body-semibold text-text-primary">
                Password
              </h4>
              <p className="text-sm text-text-secondary font-caption font-caption-normal">
                Last changed 3 months ago
              </p>
            </div>
          </div>
          
          {!showPasswordForm && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowPasswordForm(true)}
              iconName="Edit"
              iconPosition="left"
            >
              Change Password
            </Button>
          )}
        </div>

        {showPasswordForm && (
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <Input
              label="Current Password"
              type="password"
              value={passwordForm?.currentPassword}
              onChange={(e) => handlePasswordChange('currentPassword', e?.target?.value)}
              error={passwordErrors?.currentPassword}
              placeholder="Enter current password"
              required
            />

            <Input
              label="New Password"
              type="password"
              value={passwordForm?.newPassword}
              onChange={(e) => handlePasswordChange('newPassword', e?.target?.value)}
              error={passwordErrors?.newPassword}
              placeholder="Enter new password"
              description="Must be at least 8 characters long"
              required
            />

            <Input
              label="Confirm New Password"
              type="password"
              value={passwordForm?.confirmPassword}
              onChange={(e) => handlePasswordChange('confirmPassword', e?.target?.value)}
              error={passwordErrors?.confirmPassword}
              placeholder="Confirm new password"
              required
            />

            <div className="flex space-x-3 pt-4">
              <Button
                type="submit"
                variant="default"
                loading={isLoading}
                iconName="Save"
                iconPosition="left"
                className="flex-1"
              >
                Update Password
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setShowPasswordForm(false);
                  setPasswordForm({
                    currentPassword: '',
                    newPassword: '',
                    confirmPassword: ''
                  });
                  setPasswordErrors({});
                }}
                iconName="X"
                iconPosition="left"
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </form>
        )}
      </div>
      {/* Two-Factor Authentication */}
      <div className="glass-morphism rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center">
              <Icon name="Shield" size={20} className="text-secondary" />
            </div>
            <div>
              <h4 className="font-body font-body-semibold text-text-primary">
                Two-Factor Authentication
              </h4>
              <p className="text-sm text-text-secondary font-caption font-caption-normal">
                Add an extra layer of security to your account
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <span className={`text-sm font-body font-body-medium ${
              twoFactorEnabled ? 'text-success' : 'text-text-secondary'
            }`}>
              {twoFactorEnabled ? 'Enabled' : 'Disabled'}
            </span>
            <Checkbox
              checked={twoFactorEnabled}
              onChange={(e) => handleTwoFactorToggle(e?.target?.checked)}
              disabled={isLoading}
            />
          </div>
        </div>

        {twoFactorEnabled && (
          <div className="bg-success/10 border border-success/20 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <Icon name="CheckCircle" size={20} className="text-success" />
              <div>
                <p className="text-sm font-body font-body-medium text-success">
                  Two-factor authentication is active
                </p>
                <p className="text-xs text-success/80 font-caption font-caption-normal">
                  Your account is protected with SMS verification
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Active Sessions */}
      <div className="glass-morphism rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
              <Icon name="Monitor" size={20} className="text-accent" />
            </div>
            <div>
              <h4 className="font-body font-body-semibold text-text-primary">
                Active Sessions
              </h4>
              <p className="text-sm text-text-secondary font-caption font-caption-normal">
                Manage your logged-in devices
              </p>
            </div>
          </div>
          
          <Button
            variant="destructive"
            size="sm"
            onClick={handleTerminateAllSessions}
            iconName="LogOut"
            iconPosition="left"
          >
            Sign Out All
          </Button>
        </div>

        <div className="space-y-4">
          {activeSessions?.map((session) => (
            <div
              key={session?.id}
              className={`flex items-center justify-between p-4 rounded-lg border ${
                session?.current 
                  ? 'bg-primary/10 border-primary/20' :'bg-surface/50 border-border'
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  session?.current ? 'bg-primary/20' : 'bg-surface'
                }`}>
                  <Icon 
                    name={session?.device?.includes('iPhone') ? 'Smartphone' : 'Monitor'} 
                    size={20} 
                    className={session?.current ? 'text-primary' : 'text-text-secondary'} 
                  />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <p className="font-body font-body-medium text-text-primary">
                      {session?.device}
                    </p>
                    {session?.current && (
                      <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full font-caption font-caption-normal">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-text-secondary font-caption font-caption-normal">
                    {session?.browser} • {session?.location}
                  </p>
                  <p className="text-xs text-text-secondary font-caption font-caption-normal">
                    {session?.ip} • {session?.lastActive}
                  </p>
                </div>
              </div>
              
              {!session?.current && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleTerminateSession(session?.id)}
                  iconName="X"
                  iconPosition="left"
                  className="text-error hover:text-error"
                >
                  Terminate
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Security Tips */}
      <div className="glass-morphism rounded-xl p-6 border border-accent/20">
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon name="Info" size={20} className="text-accent" />
          </div>
          <div>
            <h4 className="font-body font-body-semibold text-text-primary mb-2">
              Security Tips
            </h4>
            <ul className="space-y-2 text-sm text-text-secondary font-caption font-caption-normal">
              <li className="flex items-start space-x-2">
                <Icon name="Check" size={14} className="text-accent mt-0.5 flex-shrink-0" />
                <span>Use a strong, unique password for your account</span>
              </li>
              <li className="flex items-start space-x-2">
                <Icon name="Check" size={14} className="text-accent mt-0.5 flex-shrink-0" />
                <span>Enable two-factor authentication for extra security</span>
              </li>
              <li className="flex items-start space-x-2">
                <Icon name="Check" size={14} className="text-accent mt-0.5 flex-shrink-0" />
                <span>Regularly review and terminate unused sessions</span>
              </li>
              <li className="flex items-start space-x-2">
                <Icon name="Check" size={14} className="text-accent mt-0.5 flex-shrink-0" />
                <span>Keep your devices and browsers updated</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecuritySettings;