import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const securityFeatures = [
    {
      icon: 'Shield',
      title: 'SSL Encrypted',
      description: 'Your data is protected with 256-bit SSL encryption'
    },
    {
      icon: 'Lock',
      title: 'GDPR Compliant',
      description: 'Full compliance with European data protection regulations'
    },
    {
      icon: 'Eye',
      title: 'Privacy First',
      description: 'We never sell your data or share it with third parties'
    },
    {
      icon: 'Server',
      title: 'Secure Storage',
      description: 'Data stored in SOC 2 certified data centers'
    }
  ];

  const certifications = [
    {
      name: 'ISO 27001',
      description: 'Information Security Management'
    },
    {
      name: 'SOC 2 Type II',
      description: 'Security & Availability Controls'
    },
    {
      name: 'GDPR',
      description: 'Data Protection Compliance'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Security Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {securityFeatures?.map((feature, index) => (
          <div 
            key={index}
            className="flex items-start space-x-3 p-3 glass-morphism rounded-lg border border-border hover:border-primary/30 transition-all duration-micro"
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 flex-shrink-0">
              <Icon name={feature?.icon} size={16} className="text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-body font-body-medium text-text-primary mb-1">
                {feature?.title}
              </h4>
              <p className="text-xs text-text-secondary font-body font-body-normal leading-relaxed">
                {feature?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      {/* Certifications */}
      <div className="pt-4 border-t border-border">
        <h4 className="text-sm font-body font-body-medium text-text-primary mb-3 text-center">
          Security Certifications
        </h4>
        <div className="flex flex-wrap justify-center gap-4">
          {certifications?.map((cert, index) => (
            <div 
              key={index}
              className="flex flex-col items-center p-3 glass-morphism rounded-lg border border-border min-w-0 flex-1 max-w-[120px]"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-success/20 to-primary/20 flex items-center justify-center mb-2">
                <Icon name="Award" size={16} className="text-success" />
              </div>
              <span className="text-xs font-body font-body-medium text-text-primary text-center">
                {cert?.name}
              </span>
              <span className="text-xs text-text-secondary text-center mt-1 leading-tight">
                {cert?.description}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* Trust Statement */}
      <div className="text-center pt-4">
        <div className="inline-flex items-center space-x-2 px-4 py-2 glass-morphism rounded-full border border-border">
          <Icon name="Users" size={14} className="text-primary" />
          <span className="text-xs text-text-secondary font-body font-body-normal">
            Trusted by <span className="font-body-medium text-text-primary">50,000+</span> professionals worldwide
          </span>
        </div>
      </div>
      {/* Data Protection Notice */}
      <div className="p-4 glass-morphism rounded-lg border border-border">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={16} className="text-primary mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs text-text-secondary font-body font-body-normal leading-relaxed">
              <span className="font-body-medium text-text-primary">Data Protection Promise:</span> Your personal information is encrypted, securely stored, and never shared without your explicit consent. You maintain full control over your data and can request deletion at any time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustSignals;