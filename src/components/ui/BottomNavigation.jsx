import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const BottomNavigation = () => {
  const [isToolsOpen, setIsToolsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const mainNavItems = [
    {
      id: 'home',
      label: 'Home',
      icon: 'Home',
      path: '/home-dashboard',
      badge: null
    },
    {
      id: 'detect',
      label: 'Detect',
      icon: 'Search',
      path: '/disease-detection',
      badge: null
    },
    {
      id: 'markets',
      label: 'Markets',
      icon: 'TrendingUp',
      path: '/market-rates',
      badge: 2
    },
    {
      id: 'news',
      label: 'News',
      icon: 'Newspaper',
      path: '/farming-news',
      badge: 5
    },
    {
      id: 'tools',
      label: 'Tools',
      icon: 'Settings',
      path: null,
      badge: null,
      isExpandable: true
    }
  ];

  const toolsItems = [
    {
      id: 'carbon-credit',
      label: 'Carbon Credits',
      icon: 'Leaf',
      path: '/carbon-credit-calculator',
      description: 'Calculate carbon footprint and credits'
    },
    {
      id: 'disaster',
      label: 'Disaster Management',
      icon: 'AlertTriangle',
      path: '/disaster-management',
      description: 'Emergency alerts and preparedness'
    }
  ];

  const handleNavClick = (item) => {
    if (item?.isExpandable) {
      setIsToolsOpen(!isToolsOpen);
    } else {
      navigate(item?.path);
      setIsToolsOpen(false);
    }
  };

  const handleToolClick = (tool) => {
    navigate(tool?.path);
    setIsToolsOpen(false);
  };

  const isActive = (path) => {
    if (!path) return false;
    return location?.pathname === path;
  };

  const isToolsActive = () => {
    return toolsItems?.some(tool => location?.pathname === tool?.path);
  };

  return (
    <>
      {/* Tools Overlay */}
      {isToolsOpen && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-150"
            onClick={() => setIsToolsOpen(false)}
          />
          <div className="fixed bottom-20 left-4 right-4 z-200 animate-slide-up">
            <div className="bg-card rounded-lg shadow-agricultural-lg border border-border p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-heading font-semibold text-foreground">
                  Farming Tools
                </h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsToolsOpen(false)}
                >
                  <Icon name="X" size={20} />
                </Button>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {toolsItems?.map((tool) => (
                  <button
                    key={tool?.id}
                    onClick={() => handleToolClick(tool)}
                    className={`flex items-center space-x-3 p-3 rounded-lg border transition-all duration-200 hover:shadow-agricultural-sm ${
                      isActive(tool?.path)
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-card text-card-foreground border-border hover:bg-muted'
                    }`}
                  >
                    <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${
                      isActive(tool?.path)
                        ? 'bg-primary-foreground text-primary'
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      <Icon name={tool?.icon} size={20} />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="font-body font-medium text-sm">
                        {tool?.label}
                      </div>
                      <div className="font-caption text-xs opacity-75">
                        {tool?.description}
                      </div>
                    </div>
                    <Icon name="ChevronRight" size={16} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-100 bg-card border-t border-border">
        <div className="flex items-center justify-around h-16 px-2">
          {mainNavItems?.map((item) => {
            const active = item?.isExpandable ? isToolsActive() : isActive(item?.path);
            
            return (
              <button
                key={item?.id}
                onClick={() => handleNavClick(item)}
                className={`flex flex-col items-center justify-center min-w-0 flex-1 py-2 px-1 transition-all duration-200 ${
                  active
                    ? 'text-primary' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                <div className="relative">
                  <Icon 
                    name={item?.icon} 
                    size={22} 
                    color={active ? 'var(--color-primary)' : 'currentColor'}
                  />
                  {item?.badge && (
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center font-medium">
                      {item?.badge}
                    </span>
                  )}
                  {item?.isExpandable && isToolsOpen && (
                    <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full" />
                  )}
                </div>
                <span className={`text-xs font-caption mt-1 truncate w-full text-center ${
                  active ? 'font-medium' : 'font-normal'
                }`}>
                  {item?.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default BottomNavigation;