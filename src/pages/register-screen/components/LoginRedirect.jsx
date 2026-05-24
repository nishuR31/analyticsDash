import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const LoginRedirect = () => {
  const navigate = useNavigate();

  const handleLoginRedirect = () => {
    navigate('/login-screen');
  };

  return (
    <div className="text-center space-y-4">
      {/* Divider */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-card text-text-secondary font-body font-body-normal">
            Already have an account?
          </span>
        </div>
      </div>

      {/* Login Button */}
      <Button
        variant="ghost"
        fullWidth
        onClick={handleLoginRedirect}
        iconName="LogIn"
        iconPosition="left"
        className="justify-center hover:bg-surface transition-all duration-micro"
      >
        <span className="font-body font-body-medium">
          Sign in to your account
        </span>
      </Button>

      {/* Additional Help */}
      <div className="pt-4">
        <p className="text-xs text-text-secondary font-body font-body-normal text-center">
          Need help? Contact our{' '}
          <button className="text-primary hover:text-secondary transition-colors duration-micro font-body-medium">
            support team
          </button>
          {' '}or check our{' '}
          <button className="text-primary hover:text-secondary transition-colors duration-micro font-body-medium">
            FAQ
          </button>
        </p>
      </div>

      {/* Quick Stats */}
      <div className="pt-6">
        <div className="flex items-center justify-center space-x-6 text-center">
          <div className="flex flex-col items-center">
            <div className="flex items-center space-x-1 mb-1">
              <Icon name="Clock" size={14} className="text-primary" />
              <span className="text-sm font-body font-body-semibold text-text-primary">
                2 min
              </span>
            </div>
            <span className="text-xs text-text-secondary font-body font-body-normal">
              Setup time
            </span>
          </div>
          
          <div className="w-px h-8 bg-border"></div>
          
          <div className="flex flex-col items-center">
            <div className="flex items-center space-x-1 mb-1">
              <Icon name="Zap" size={14} className="text-accent" />
              <span className="text-sm font-body font-body-semibold text-text-primary">
                Instant
              </span>
            </div>
            <span className="text-xs text-text-secondary font-body font-body-normal">
              Activation
            </span>
          </div>
          
          <div className="w-px h-8 bg-border"></div>
          
          <div className="flex flex-col items-center">
            <div className="flex items-center space-x-1 mb-1">
              <Icon name="Shield" size={14} className="text-success" />
              <span className="text-sm font-body font-body-semibold text-text-primary">
                100%
              </span>
            </div>
            <span className="text-xs text-text-secondary font-body font-body-normal">
              Secure
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginRedirect;