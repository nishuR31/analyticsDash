import React from 'react';
import { Helmet } from 'react-helmet';
import AuthenticationLayout from '../../components/ui/AuthenticationLayout';
import RegistrationForm from './components/RegistrationForm';
import SocialRegistration from './components/SocialRegistration';
import TrustSignals from './components/TrustSignals';
import LoginRedirect from './components/LoginRedirect';

const RegisterScreen = () => {
  return (
    <>
      <Helmet>
        <title>Create Account - PurpleTodo Pro</title>
        <meta name="description" content="Join PurpleTodo Pro and start managing your tasks with advanced productivity tools, analytics, and cross-device synchronization." />
        <meta name="keywords" content="todo app, task management, productivity, register, signup, account creation" />
        <meta property="og:title" content="Create Account - PurpleTodo Pro" />
        <meta property="og:description" content="Professional task management with advanced features and analytics" />
        <meta property="og:type" content="website" />
      </Helmet>

      <AuthenticationLayout
        title="Create Your Account"
        subtitle="Join thousands of professionals who trust PurpleTodo Pro for their productivity needs"
      >
        <div className="space-y-8">
          {/* Main Registration Form */}
          <RegistrationForm />

          {/* Social Registration Options */}
          <SocialRegistration />

          {/* Trust Signals and Security Information */}
          <div className="pt-4">
            <TrustSignals />
          </div>

          {/* Login Redirect */}
          <LoginRedirect />
        </div>
      </AuthenticationLayout>
    </>
  );
};

export default RegisterScreen;