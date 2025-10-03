import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AlertsCard = ({ alerts }) => {
  const getAlertIcon = (type) => {
    const icons = {
      'weather': 'Cloud',
      'disease': 'AlertTriangle',
      'market': 'TrendingDown',
      'government': 'Info'
    };
    return icons?.[type] || 'Bell';
  };

  const getAlertColor = (severity) => {
    const colors = {
      'high': '#EF4444',
      'medium': '#F59E0B',
      'low': '#3B82F6'
    };
    return colors?.[severity] || '#6B7280';
  };

  const getAlertBgColor = (severity) => {
    const colors = {
      'high': 'bg-red-50 border-red-200',
      'medium': 'bg-yellow-50 border-yellow-200',
      'low': 'bg-blue-50 border-blue-200'
    };
    return colors?.[severity] || 'bg-gray-50 border-gray-200';
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading font-semibold text-foreground">
          Farm Alerts
        </h3>
        <div className="flex items-center space-x-1">
          <Icon name="Bell" size={16} color="var(--color-accent)" />
          <span className="bg-accent text-accent-foreground text-xs px-2 py-1 rounded-full font-medium">
            {alerts?.length}
          </span>
        </div>
      </div>
      <div className="space-y-3">
        {alerts?.map((alert) => (
          <div 
            key={alert?.id} 
            className={`p-3 rounded-lg border ${getAlertBgColor(alert?.severity)}`}
          >
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <Icon 
                  name={getAlertIcon(alert?.type)} 
                  size={18} 
                  color={getAlertColor(alert?.severity)} 
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-body text-sm font-medium text-foreground">
                    {alert?.title}
                  </h4>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    alert?.severity === 'high' ? 'bg-red-100 text-red-700' :
                    alert?.severity === 'medium'? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {alert?.severity?.toUpperCase()}
                  </span>
                </div>
                
                <p className="font-body text-xs text-muted-foreground line-clamp-2 mb-2">
                  {alert?.message}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="font-caption text-xs text-muted-foreground">
                    {alert?.timestamp}
                  </span>
                  {alert?.actionRequired && (
                    <Button variant="ghost" size="xs">
                      Take Action
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertsCard;
