import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const HeaderNavigation = () => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const userMenuRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const isAuthPage = location.pathname === '/login-screen' || location.pathname === '/register-screen';

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef?.current && !userMenuRef?.current?.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e?.preventDefault();
    if (searchQuery?.trim()) {
      console.log('Searching for:', searchQuery);
    }
  };

  const handleUserMenuToggle = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  const handleProfileClick = () => {
    navigate('/user-profile');
    setIsUserMenuOpen(false);
  };

  const handleLogout = () => {
    console.log('Logging out...');
    navigate('/login-screen');
    setIsUserMenuOpen(false);
  };

  if (isAuthPage) {
    return null;
  }

  return (
    <header className="sticky top-0 z-header w-full glass-morphism border-b border-border">
      <div className="flex h-16 items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary shadow-floating">
            <Icon name="CheckSquare" size={20} color="white" strokeWidth={2.5} />
          </div>
          <h1 className="text-xl font-heading font-heading-semibold text-text-primary">
            PurpleTodo Pro
          </h1>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-md mx-8">
          <form onSubmit={handleSearch} className="relative">
            <div className={`relative transition-all duration-micro ${
              isSearchFocused ? 'transform scale-105' : ''
            }`}>
              <Icon 
                name="Search" 
                size={18} 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" 
              />
              <input
                type="text"
                placeholder="Search tasks, projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e?.target?.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                className="w-full pl-10 pr-4 py-2 bg-surface border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all duration-micro"
              />
            </div>
          </form>
        </div>

        {/* Right Actions */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <Button
            variant="ghost"
            size="icon"
            className="relative hover:bg-surface transition-colors duration-micro"
          >
            <Icon name="Bell" size={20} className="text-text-secondary" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full animate-breathe"></span>
          </Button>

          {/* User Menu */}
          <div className="relative" ref={userMenuRef}>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleUserMenuToggle}
              className="relative hover:bg-surface transition-colors duration-micro"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center shadow-md">
                <Icon name="User" size={16} color="white" />
              </div>
            </Button>

            {/* User Dropdown */}
            {isUserMenuOpen && (
              <div className="absolute right-0 mt-2 w-56 glass-morphism rounded-lg shadow-lg border border-border animate-slide-in">
                <div className="p-4 border-b border-border">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center">
                      <Icon name="User" size={18} color="white" />
                    </div>
                    <div>
                      <p className="text-sm font-body font-body-medium text-text-primary">John Doe</p>
                      <p className="text-xs text-text-secondary">john.doe@example.com</p>
                    </div>
                  </div>
                </div>
                
                <div className="py-2">
                  <button
                    onClick={handleProfileClick}
                    className="w-full px-4 py-2 text-left text-sm text-text-primary hover:bg-surface transition-colors duration-micro flex items-center space-x-3"
                  >
                    <Icon name="Settings" size={16} className="text-text-secondary" />
                    <span>Profile Settings</span>
                  </button>
                  
                  <button
                    className="w-full px-4 py-2 text-left text-sm text-text-primary hover:bg-surface transition-colors duration-micro flex items-center space-x-3"
                  >
                    <Icon name="HelpCircle" size={16} className="text-text-secondary" />
                    <span>Help & Support</span>
                  </button>
                  
                  <div className="border-t border-border my-2"></div>
                  
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2 text-left text-sm text-error hover:bg-surface transition-colors duration-micro flex items-center space-x-3"
                  >
                    <Icon name="LogOut" size={16} className="text-error" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeaderNavigation;