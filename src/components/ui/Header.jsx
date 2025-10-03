import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const location = useLocation();

  const languages = [
    { code: 'en', name: 'English', native: 'English' },
    { code: 'hi', name: 'Hindi', native: 'हिंदी' },
    { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ' }
  ];

  const handleLanguageChange = (langCode) => {
    setCurrentLanguage(langCode);
    setIsLanguageOpen(false);
    localStorage.setItem('agrow-language', langCode);
  };

  const getCurrentLanguageName = () => {
    const lang = languages?.find(l => l?.code === currentLanguage);
    return lang ? lang?.native : 'English';
  };

  const getPageTitle = () => {
    const titles = {
      '/home-dashboard': 'Dashboard',
      '/disease-detection': 'Disease Detection',
      '/market-rates': 'Market Rates',
      '/farming-news': 'Farming News',
      '/carbon-credit-calculator': 'Carbon Credits',
      '/disaster-management': 'Disaster Management'
    };
    return titles?.[location?.pathname] || 'AGrow Plus';
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-100 bg-card border-b border-border shadow-agricultural-sm">
      <div className="flex items-center justify-between h-16 px-4">
        {/* Logo Section */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
            <Icon name="Leaf" size={24} color="white" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-lg font-heading font-semibold text-foreground">
              AGrow Plus
            </h1>
            <span className="text-xs font-caption text-muted-foreground hidden sm:block">
              Smart Farming Assistant
            </span>
          </div>
        </div>

        {/* Page Title - Hidden on mobile */}
        <div className="hidden md:block">
          <h2 className="text-lg font-heading font-medium text-foreground">
            {getPageTitle()}
          </h2>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-3">
          {/* Notifications */}
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={() => {}}
          >
            <Icon name="Bell" size={20} />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center font-medium">
              3
            </span>
          </Button>

          {/* Language Toggle */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsLanguageOpen(!isLanguageOpen)}
              className="flex items-center space-x-2"
            >
              <Icon name="Globe" size={16} />
              <span className="hidden sm:inline font-body text-sm">
                {getCurrentLanguageName()}
              </span>
              <Icon name="ChevronDown" size={14} />
            </Button>

            {/* Language Dropdown */}
            {isLanguageOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-lg shadow-agricultural-md z-200 animate-slide-up">
                <div className="py-2">
                  {languages?.map((lang) => (
                    <button
                      key={lang?.code}
                      onClick={() => handleLanguageChange(lang?.code)}
                      className={`w-full px-4 py-2 text-left hover:bg-muted transition-colors duration-150 flex items-center justify-between ${
                        currentLanguage === lang?.code ? 'bg-muted text-primary' : 'text-popover-foreground'
                      }`}
                    >
                      <div className="flex flex-col">
                        <span className="font-body text-sm">{lang?.native}</span>
                        <span className="font-caption text-xs text-muted-foreground">{lang?.name}</span>
                      </div>
                      {currentLanguage === lang?.code && (
                        <Icon name="Check" size={16} color="var(--color-primary)" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Profile Menu */}
          <Button
            variant="ghost"
            size="icon"
            className="w-8 h-8 rounded-full bg-primary text-primary-foreground"
            onClick={() => {}}
          >
            <Icon name="User" size={16} />
          </Button>
        </div>
      </div>
      {/* Mobile Page Title */}
      <div className="md:hidden px-4 pb-3">
        <h2 className="text-base font-heading font-medium text-foreground">
          {getPageTitle()}
        </h2>
      </div>
      {/* Click outside to close language dropdown */}
      {isLanguageOpen && (
        <div
          className="fixed inset-0 z-150"
          onClick={() => setIsLanguageOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;