import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AnalyticsDashboard from './pages/analytics-dashboard';
import LoginScreen from './pages/login-screen';
import PomodoroTimer from './pages/pomodoro-timer';
import RegisterScreen from './pages/register-screen';
import UserProfile from './pages/user-profile';
import TodoManagement from './pages/todo-management';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AnalyticsDashboard />} />
        <Route path="/analytics-dashboard" element={<AnalyticsDashboard />} />
        <Route path="/login-screen" element={<LoginScreen />} />
        <Route path="/pomodoro-timer" element={<PomodoroTimer />} />
        <Route path="/register-screen" element={<RegisterScreen />} />
        <Route path="/user-profile" element={<UserProfile />} />
        <Route path="/todo-management" element={<TodoManagement />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
