import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthenticationLayout from '../../components/ui/AuthenticationLayout';
import LoginForm from './components/LoginForm';
import SecurityBadges from './components/SecurityBadges';
import WelcomeMessage from './components/WelcomeMessage';

const LoginScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already authenticated
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    if (isAuthenticated === 'true') {
      navigate('/todo-management');
    }
  }, [navigate]);

  return (
    <AuthenticationLayout
      title="Welcome Back"
      subtitle="Sign in to access your personalized todo workspace"
    >
      <WelcomeMessage />
      <LoginForm />
      <SecurityBadges />
    </AuthenticationLayout>
  );
};

export default LoginScreen;