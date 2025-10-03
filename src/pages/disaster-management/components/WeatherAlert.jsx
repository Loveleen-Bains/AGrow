import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WeatherAlert = ({ alert, onViewDetails, onDismiss }) => {
  const getSeverityConfig = (severity) => {
    switch (severity) {
      case 'extreme':
        return {
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200',
          iconColor: 'text-red-600',
          textColor: 'text-red-800',
          badgeColor: 'bg-red-100 text-red-800'
        };
      case 'severe':
        return {
          bgColor: 'bg-orange-50',
          borderColor: 'border-orange-200',
          iconColor: 'text-orange-600',
          textColor: 'text-orange-800',
          badgeColor: 'bg-orange-100 text-orange-800'
        };
      case 'moderate':
        return {
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-200',
          iconColor: 'text-yellow-600',
          textColor: 'text-yellow-800',
          badgeColor: 'bg-yellow-100 text-yellow-800'
        };
      default:
        return {
          bgColor: 'bg-blue-50',
          borderColor: 'border-blue-200',
          iconColor: 'text-blue-600',
          textColor: 'text-blue-800',
          badgeColor: 'bg-blue-100 text-blue-800'
        };
    }
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case 'flood':
        return 'CloudRain';
      case 'drought':
        return 'Sun';
      case 'hailstorm':
        return 'CloudSnow';
      case 'cyclone':
        return 'Wind';
      default:
        return 'AlertTriangle';
    }
  };

  const config = getSeverityConfig(alert?.severity);

  return (
    <div className={`rounded-lg border-2 p-4 ${config?.bgColor} ${config?.borderColor}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-full bg-white ${config?.iconColor}`}>
            <Icon name={getAlertIcon(alert?.type)} size={24} />
          </div>
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <h3 className={`font-heading font-semibold text-lg ${config?.textColor}`}>
                {alert?.title}
              </h3>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${config?.badgeColor}`}>
                {alert?.severity?.toUpperCase()}
              </span>
            </div>
            <p className={`text-sm ${config?.textColor} opacity-80`}>
              {alert?.district} • Valid until {alert?.validUntil}
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDismiss(alert?.id)}
          className="text-gray-500 hover:text-gray-700"
        >
          <Icon name="X" size={16} />
        </Button>
      </div>
      <p className={`text-sm ${config?.textColor} mb-4 leading-relaxed`}>
        {alert?.description}
      </p>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-xs text-gray-600">
          <div className="flex items-center space-x-1">
            <Icon name="Clock" size={14} />
            <span>Issued: {alert?.issuedAt}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="MapPin" size={14} />
            <span>{alert?.affectedAreas} areas</span>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onViewDetails(alert)}
          className="text-xs"
        >
          View Details
        </Button>
      </div>
    </div>
  );
};

export default WeatherAlert;
