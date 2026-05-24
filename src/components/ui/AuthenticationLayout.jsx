import React from 'react';
import Icon from '../AppIcon';

const AuthenticationLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5"></div>
      
      {/* Floating Orbs */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-breathe"></div>
      <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-secondary/10 rounded-full blur-3xl animate-breathe" style={{ animationDelay: '1s' }}></div>
      
      <div className="relative w-full max-w-md">
        {/* Logo and Brand */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary shadow-floating animate-breathe">
              <Icon name="CheckSquare" size={32} color="white" strokeWidth={2.5} />
            </div>
          </div>
          <h1 className="text-3xl font-heading font-heading-bold text-text-primary mb-2">
            PurpleTodo Pro
          </h1>
          <p className="text-text-secondary font-body font-body-normal">
            Professional task management reimagined
          </p>
        </div>

        {/* Main Card */}
        <div className="glass-morphism rounded-2xl p-8 shadow-lg">
          {/* Header */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-heading font-heading-semibold text-text-primary mb-2">
              {title}
            </h2>
            {subtitle && (
              <p className="text-text-secondary font-body font-body-normal">
                {subtitle}
              </p>
            )}
          </div>

          {/* Content */}
          <div className="space-y-6">
            {children}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-xs text-text-secondary font-caption font-caption-normal">
            © 2025 PurpleTodo Pro. Crafted for productivity professionals.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthenticationLayout;