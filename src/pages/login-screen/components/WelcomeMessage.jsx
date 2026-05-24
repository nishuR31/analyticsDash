import React from 'react';

const WelcomeMessage = () => {
  const currentHour = new Date()?.getHours();
  
  const getGreeting = () => {
    if (currentHour < 12) return 'Good morning';
    if (currentHour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const getMotivationalMessage = () => {
    const messages = [
      'Ready to boost your productivity?',
      'Let\'s organize your day efficiently',
      'Time to tackle your goals',
      'Your productive workspace awaits',
      'Let\'s make today count'
    ];
    
    return messages?.[Math.floor(Math.random() * messages?.length)];
  };

  return (
    <div className="text-center mb-8">
      <h2 className="text-2xl font-heading font-heading-semibold text-text-primary mb-2">
        {getGreeting()}!
      </h2>
      <p className="text-text-secondary font-body font-body-normal mb-4">
        {getMotivationalMessage()}
      </p>
      <div className="flex items-center justify-center space-x-2 text-sm text-text-secondary">
        <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
        <span className="font-caption font-caption-normal">
          All systems operational
        </span>
      </div>
    </div>
  );
};

export default WelcomeMessage;