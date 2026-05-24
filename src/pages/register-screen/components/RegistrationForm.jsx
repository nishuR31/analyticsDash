import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';


const RegistrationForm = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    theme: 'dark-purple',
    productivityGoal: 'moderate',
    agreeToTerms: false,
    agreeToPrivacy: false,
    marketingEmails: false
  });
  const [errors, setErrors] = useState({});
  const [passwordStrength, setPasswordStrength] = useState(0);

  const themeOptions = [
    { value: 'dark-purple', label: 'Dark Purple (Default)' },
    { value: 'midnight-blue', label: 'Midnight Blue' },
    { value: 'forest-green', label: 'Forest Green' },
    { value: 'charcoal-gray', label: 'Charcoal Gray' }
  ];

  const productivityGoalOptions = [
    { value: 'light', label: 'Light - 1-3 tasks per day' },
    { value: 'moderate', label: 'Moderate - 4-8 tasks per day' },
    { value: 'intensive', label: 'Intensive - 9+ tasks per day' },
    { value: 'custom', label: 'Custom - I\'ll set my own pace' }
  ];

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex?.test(email);
  };

  const calculatePasswordStrength = (password) => {
    let strength = 0;
    if (password?.length >= 8) strength += 25;
    if (/[A-Z]/?.test(password)) strength += 25;
    if (/[a-z]/?.test(password)) strength += 25;
    if (/[0-9]/?.test(password)) strength += 25;
    return strength;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear specific field error
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }

    // Calculate password strength
    if (field === 'password') {
      setPasswordStrength(calculatePasswordStrength(value));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!formData?.fullName?.trim()) {
        newErrors.fullName = 'Full name is required';
      }
      if (!formData?.email?.trim()) {
        newErrors.email = 'Email address is required';
      } else if (!validateEmail(formData?.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
    }

    if (step === 2) {
      if (!formData?.password) {
        newErrors.password = 'Password is required';
      } else if (formData?.password?.length < 8) {
        newErrors.password = 'Password must be at least 8 characters long';
      }
      if (!formData?.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData?.password !== formData?.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    if (step === 3) {
      if (!formData?.agreeToTerms) {
        newErrors.agreeToTerms = 'You must agree to the Terms of Service';
      }
      if (!formData?.agreeToPrivacy) {
        newErrors.agreeToPrivacy = 'You must agree to the Privacy Policy';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateStep(3)) return;

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Registration data:', formData);
      setIsLoading(false);
      navigate('/todo-management');
    }, 2000);
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength < 25) return 'bg-error';
    if (passwordStrength < 50) return 'bg-warning';
    if (passwordStrength < 75) return 'bg-accent';
    return 'bg-success';
  };

  const getPasswordStrengthText = () => {
    if (passwordStrength < 25) return 'Weak';
    if (passwordStrength < 50) return 'Fair';
    if (passwordStrength < 75) return 'Good';
    return 'Strong';
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-body font-body-medium text-text-primary">
            Step {currentStep} of 3
          </span>
          <span className="text-sm text-text-secondary">
            {Math.round((currentStep / 3) * 100)}% Complete
          </span>
        </div>
        <div className="w-full bg-surface rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500"
            style={{ width: `${(currentStep / 3) * 100}%` }}
          ></div>
        </div>
      </div>
      {/* Step 1: Basic Information */}
      {currentStep === 1 && (
        <div className="space-y-4 animate-slide-in">
          <div className="text-center mb-6">
            <h3 className="text-lg font-heading font-heading-semibold text-text-primary mb-2">
              Let's get started
            </h3>
            <p className="text-text-secondary font-body font-body-normal">
              Tell us a bit about yourself
            </p>
          </div>

          <Input
            label="Full Name"
            type="text"
            placeholder="Enter your full name"
            value={formData?.fullName}
            onChange={(e) => handleInputChange('fullName', e?.target?.value)}
            error={errors?.fullName}
            required
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="Enter your email address"
            description="We'll use this for account verification and updates"
            value={formData?.email}
            onChange={(e) => handleInputChange('email', e?.target?.value)}
            error={errors?.email}
            required
          />

          <Button
            type="button"
            onClick={handleNextStep}
            fullWidth
            iconName="ArrowRight"
            iconPosition="right"
            className="mt-6"
          >
            Continue
          </Button>
        </div>
      )}
      {/* Step 2: Security */}
      {currentStep === 2 && (
        <div className="space-y-4 animate-slide-in">
          <div className="text-center mb-6">
            <h3 className="text-lg font-heading font-heading-semibold text-text-primary mb-2">
              Secure your account
            </h3>
            <p className="text-text-secondary font-body font-body-normal">
              Create a strong password to protect your data
            </p>
          </div>

          <div>
            <Input
              label="Password"
              type="password"
              placeholder="Create a strong password"
              description="Must be at least 8 characters with mixed case, numbers"
              value={formData?.password}
              onChange={(e) => handleInputChange('password', e?.target?.value)}
              error={errors?.password}
              required
            />
            
            {formData?.password && (
              <div className="mt-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-text-secondary">Password Strength</span>
                  <span className={`text-xs font-medium ${
                    passwordStrength < 25 ? 'text-error' :
                    passwordStrength < 50 ? 'text-warning' :
                    passwordStrength < 75 ? 'text-accent' : 'text-success'
                  }`}>
                    {getPasswordStrengthText()}
                  </span>
                </div>
                <div className="w-full bg-surface rounded-full h-1">
                  <div 
                    className={`h-1 rounded-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                    style={{ width: `${passwordStrength}%` }}
                  ></div>
                </div>
              </div>
            )}
          </div>

          <Input
            label="Confirm Password"
            type="password"
            placeholder="Confirm your password"
            value={formData?.confirmPassword}
            onChange={(e) => handleInputChange('confirmPassword', e?.target?.value)}
            error={errors?.confirmPassword}
            required
          />

          <div className="flex space-x-3 mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={handlePrevStep}
              iconName="ArrowLeft"
              iconPosition="left"
              className="flex-1"
            >
              Back
            </Button>
            <Button
              type="button"
              onClick={handleNextStep}
              iconName="ArrowRight"
              iconPosition="right"
              className="flex-1"
            >
              Continue
            </Button>
          </div>
        </div>
      )}
      {/* Step 3: Preferences & Terms */}
      {currentStep === 3 && (
        <div className="space-y-4 animate-slide-in">
          <div className="text-center mb-6">
            <h3 className="text-lg font-heading font-heading-semibold text-text-primary mb-2">
              Customize your experience
            </h3>
            <p className="text-text-secondary font-body font-body-normal">
              Set your preferences and review our terms
            </p>
          </div>

          <Select
            label="Preferred Theme"
            description="You can change this later in settings"
            options={themeOptions}
            value={formData?.theme}
            onChange={(value) => handleInputChange('theme', value)}
          />

          <Select
            label="Productivity Goal"
            description="Helps us customize your dashboard and recommendations"
            options={productivityGoalOptions}
            value={formData?.productivityGoal}
            onChange={(value) => handleInputChange('productivityGoal', value)}
          />

          <div className="space-y-3 pt-4 border-t border-border">
            <Checkbox
              label="I agree to the Terms of Service"
              checked={formData?.agreeToTerms}
              onChange={(e) => handleInputChange('agreeToTerms', e?.target?.checked)}
              error={errors?.agreeToTerms}
              required
            />

            <Checkbox
              label="I agree to the Privacy Policy"
              checked={formData?.agreeToPrivacy}
              onChange={(e) => handleInputChange('agreeToPrivacy', e?.target?.checked)}
              error={errors?.agreeToPrivacy}
              required
            />

            <Checkbox
              label="Send me productivity tips and feature updates"
              description="Optional - you can unsubscribe anytime"
              checked={formData?.marketingEmails}
              onChange={(e) => handleInputChange('marketingEmails', e?.target?.checked)}
            />
          </div>

          <div className="flex space-x-3 mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={handlePrevStep}
              iconName="ArrowLeft"
              iconPosition="left"
              className="flex-1"
            >
              Back
            </Button>
            <Button
              type="submit"
              loading={isLoading}
              iconName="CheckCircle"
              iconPosition="right"
              className="flex-1"
            >
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </div>
        </div>
      )}
    </form>
  );
};

export default RegistrationForm;