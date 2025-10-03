import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const LanguageToggle = ({ className = '', onLanguageChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');

  const languages = [
    { code: 'en', name: 'English', native: 'English', flag: '🇺🇸' },
    { code: 'hi', name: 'Hindi', native: 'हिंदी', flag: '🇮🇳' },
    { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', flag: '🇮🇳' }
  ];

  useEffect(() => {
    const savedLanguage = localStorage.getItem('agrow-language');
    if (savedLanguage && languages?.find(l => l?.code === savedLanguage)) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  const handleLanguageChange = (langCode) => {
    setCurrentLanguage(langCode);
    setIsOpen(false);
    localStorage.setItem('agrow-language', langCode);
    
    if (onLanguageChange) {
      onLanguageChange(langCode);
    }

    // Trigger a custom event for global language change
    window.dispatchEvent(new CustomEvent('languageChange', { detail: langCode }));
  };

  const getCurrentLanguage = () => {
    return languages?.find(l => l?.code === currentLanguage) || languages?.[0];
  };

  const currentLang = getCurrentLanguage();

  return (
    <div className={`relative ${className}`}>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2"
      >
        <span className="text-base">{currentLang?.flag}</span>
        <span className="hidden sm:inline font-body text-sm">
          {currentLang?.native}
        </span>
        <Icon name="ChevronDown" size={14} />
      </Button>
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-150"
            onClick={() => setIsOpen(false)}
          />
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
                  <div className="flex items-center space-x-3">
                    <span className="text-base">{lang?.flag}</span>
                    <div className="flex flex-col">
                      <span className="font-body text-sm">{lang?.native}</span>
                      <span className="font-caption text-xs text-muted-foreground">{lang?.name}</span>
                    </div>
                  </div>
                  {currentLanguage === lang?.code && (
                    <Icon name="Check" size={16} color="var(--color-primary)" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default LanguageToggle;