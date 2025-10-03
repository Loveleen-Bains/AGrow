import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ResourceLocation = ({ resource, onNavigate, onCall }) => {
  const [showDetails, setShowDetails] = useState(false);

  const getResourceIcon = (type) => {
    switch (type) {
      case 'relief_center':
        return 'Home';
      case 'veterinary':
        return 'Heart';
      case 'supply_point':
        return 'Package';
      case 'hospital':
        return 'Cross';
      case 'bank':
        return 'CreditCard';
      default:
        return 'MapPin';
    }
  };

  const getResourceColor = (type) => {
    switch (type) {
      case 'relief_center':
        return 'bg-blue-100 text-blue-600';
      case 'veterinary':
        return 'bg-purple-100 text-purple-600';
      case 'supply_point':
        return 'bg-green-100 text-green-600';
      case 'hospital':
        return 'bg-red-100 text-red-600';
      case 'bank':
        return 'bg-yellow-100 text-yellow-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open':
        return 'bg-green-100 text-green-800';
      case 'busy':
        return 'bg-orange-100 text-orange-800';
      case 'closed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-agricultural-sm">
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-start space-x-3">
            <div className={`p-2 rounded-lg ${getResourceColor(resource?.type)}`}>
              <Icon name={getResourceIcon(resource?.type)} size={20} />
            </div>
            <div className="flex-1">
              <h3 className="font-heading font-semibold text-foreground mb-1">
                {resource?.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-2">
                {resource?.address}
              </p>
              <div className="flex items-center space-x-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(resource?.status)}`}>
                  {resource?.status?.toUpperCase()}
                </span>
                <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                  <Icon name="MapPin" size={12} />
                  <span>{resource?.distance} km away</span>
                </div>
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowDetails(!showDetails)}
          >
            <Icon name={showDetails ? "ChevronUp" : "ChevronDown"} size={16} />
          </Button>
        </div>

        <div className="flex items-center space-x-2 mb-3">
          <Button
            variant="default"
            size="sm"
            onClick={() => onNavigate(resource?.coordinates)}
            iconName="Navigation"
            iconSize={14}
          >
            Navigate
          </Button>
          {resource?.phone && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onCall(resource?.phone)}
              iconName="Phone"
              iconSize={14}
            >
              Call
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowDetails(!showDetails)}
            iconName="Info"
            iconSize={14}
          >
            Details
          </Button>
        </div>

        {showDetails && (
          <div className="border-t border-border pt-4 space-y-3">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-heading font-medium text-foreground text-sm mb-2">
                  Operating Hours
                </h4>
                <p className="text-sm text-muted-foreground">
                  {resource?.operatingHours}
                </p>
              </div>
              <div>
                <h4 className="font-heading font-medium text-foreground text-sm mb-2">
                  Contact Person
                </h4>
                <p className="text-sm text-muted-foreground">
                  {resource?.contactPerson}
                </p>
              </div>
            </div>

            {resource?.services && (
              <div>
                <h4 className="font-heading font-medium text-foreground text-sm mb-2">
                  Available Services
                </h4>
                <div className="flex flex-wrap gap-2">
                  {resource?.services?.map((service, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {resource?.capacity && (
              <div>
                <h4 className="font-heading font-medium text-foreground text-sm mb-2">
                  Current Capacity
                </h4>
                <div className="flex items-center space-x-3">
                  <div className="flex-1 bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(resource?.capacity?.current / resource?.capacity?.total) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {resource?.capacity?.current}/{resource?.capacity?.total}
                  </span>
                </div>
              </div>
            )}

            {resource?.coordinates && (
              <div className="bg-muted/50 rounded-lg p-3">
                <iframe
                  width="100%"
                  height="150"
                  loading="lazy"
                  title={resource?.name}
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps?q=${resource?.coordinates?.lat},${resource?.coordinates?.lng}&z=15&output=embed`}
                  className="rounded-lg"
                />
              </div>
            )}

            {resource?.lastUpdated && (
              <div className="text-xs text-muted-foreground">
                Last updated: {resource?.lastUpdated}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResourceLocation;