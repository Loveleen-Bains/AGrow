import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TrendingSidebar = ({ trendingTopics, emergencyAlerts, onTopicClick }) => {
  return (
    <div className="hidden lg:block w-80 space-y-6">
      {/* Emergency Alerts */}
      {emergencyAlerts?.length > 0 && (
        <div className="bg-card border border-border rounded-lg shadow-agricultural-sm p-4">
          <div className="flex items-center space-x-2 mb-4">
            <Icon name="AlertTriangle" size={20} className="text-error" />
            <h3 className="font-heading font-semibold text-foreground">
              Emergency Alerts
            </h3>
          </div>
          <div className="space-y-3">
            {emergencyAlerts?.map((alert) => (
              <div
                key={alert?.id}
                className="p-3 bg-error bg-opacity-10 border border-error border-opacity-20 rounded-lg"
              >
                <div className="flex items-start space-x-2">
                  <Icon name="AlertCircle" size={16} className="text-error mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-body font-medium text-sm text-foreground mb-1">
                      {alert?.title}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {alert?.description}
                    </p>
                    <span className="text-xs text-error font-medium">
                      {alert?.location}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Trending Topics */}
      <div className="bg-card border border-border rounded-lg shadow-agricultural-sm p-4">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="TrendingUp" size={20} className="text-primary" />
          <h3 className="font-heading font-semibold text-foreground">
            Trending Topics
          </h3>
        </div>
        <div className="space-y-2">
          {trendingTopics?.map((topic, index) => (
            <button
              key={topic?.id}
              onClick={() => onTopicClick(topic?.keyword)}
              className="w-full flex items-center justify-between p-3 hover:bg-muted rounded-lg transition-colors duration-150 text-left"
            >
              <div className="flex items-center space-x-3">
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                  index < 3 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                }`}>
                  {index + 1}
                </span>
                <div>
                  <span className="font-body text-sm text-foreground block">
                    {topic?.title}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {topic?.articleCount} articles
                  </span>
                </div>
              </div>
              <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
            </button>
          ))}
        </div>
      </div>
      {/* Quick Links */}
      <div className="bg-card border border-border rounded-lg shadow-agricultural-sm p-4">
        <h3 className="font-heading font-semibold text-foreground mb-4">
          Quick Links
        </h3>
        <div className="space-y-2">
          {[
            { label: 'Government Schemes', icon: 'Building2', count: 12 },
            { label: 'Weather Updates', icon: 'Cloud', count: 8 },
            { label: 'Market Analysis', icon: 'BarChart3', count: 15 },
            { label: 'Technology News', icon: 'Smartphone', count: 6 }
          ]?.map((link) => (
            <Button
              key={link?.label}
              variant="ghost"
              className="w-full justify-between p-3 h-auto"
            >
              <div className="flex items-center space-x-3">
                <Icon name={link?.icon} size={16} className="text-primary" />
                <span className="font-body text-sm">{link?.label}</span>
              </div>
              <span className="text-xs text-muted-foreground">
                {link?.count}
              </span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrendingSidebar;
