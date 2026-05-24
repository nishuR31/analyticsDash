import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadges = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      text: 'SSL Secured',
      description: '256-bit encryption'
    },
    {
      icon: 'Lock',
      text: 'Privacy Protected',
      description: 'GDPR compliant'
    },
    {
      icon: 'CheckCircle',
      text: 'Verified Platform',
      description: 'Trusted by professionals'
    }
  ];

  return (
    <div className="mt-8 pt-6 border-t border-border/50">
      <div className="flex flex-wrap justify-center gap-4">
        {securityFeatures?.map((feature, index) => (
          <div
            key={index}
            className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-surface/30 border border-border/30 transition-all duration-micro hover:bg-surface/50"
          >
            <Icon 
              name={feature?.icon} 
              size={16} 
              className="text-success flex-shrink-0" 
            />
            <div className="text-center">
              <p className="text-xs font-caption font-caption-medium text-text-primary">
                {feature?.text}
              </p>
              <p className="text-xs text-text-secondary opacity-75">
                {feature?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-4">
        <p className="text-xs text-text-secondary font-caption font-caption-normal opacity-75">
          Your data is protected with enterprise-grade security
        </p>
      </div>
    </div>
  );
};

export default SecurityBadges;