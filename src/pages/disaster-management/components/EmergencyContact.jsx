import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmergencyContact = ({ contact, onCall }) => {
  const getContactIcon = (type) => {
    switch (type) {
      case 'helpline':
        return 'Phone';
      case 'agricultural_officer':
        return 'User';
      case 'disaster_response':
        return 'Shield';
      case 'veterinary':
        return 'Heart';
      default:
        return 'Phone';
    }
  };

  const getContactColor = (type) => {
    switch (type) {
      case 'helpline':
        return 'bg-red-100 text-red-600';
      case 'agricultural_officer':
        return 'bg-green-100 text-green-600';
      case 'disaster_response':
        return 'bg-blue-100 text-blue-600';
      case 'veterinary':
        return 'bg-purple-100 text-purple-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 shadow-agricultural-sm">
      <div className="flex items-start space-x-3">
        <div className={`p-3 rounded-full ${getContactColor(contact?.type)}`}>
          <Icon name={getContactIcon(contact?.type)} size={20} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-heading font-semibold text-foreground text-sm mb-1">
            {contact?.name}
          </h3>
          <p className="text-xs text-muted-foreground mb-2">
            {contact?.designation}
          </p>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <Icon name="Phone" size={14} className="text-muted-foreground" />
              <span className="text-sm font-mono text-foreground">
                {contact?.phone}
              </span>
            </div>
            {contact?.email && (
              <div className="flex items-center space-x-2">
                <Icon name="Mail" size={14} className="text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  {contact?.email}
                </span>
              </div>
            )}
            {contact?.location && (
              <div className="flex items-center space-x-2">
                <Icon name="MapPin" size={14} className="text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  {contact?.location}
                </span>
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col space-y-2">
          <Button
            variant="default"
            size="sm"
            onClick={() => onCall(contact?.phone)}
            className="text-xs"
            iconName="Phone"
            iconSize={14}
          >
            Call
          </Button>
          {contact?.whatsapp && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open(`https://wa.me/${contact?.whatsapp}`, '_blank')}
              className="text-xs"
              iconName="MessageCircle"
              iconSize={14}
            >
              WhatsApp
            </Button>
          )}
        </div>
      </div>
      {contact?.availability && (
        <div className="mt-3 pt-3 border-t border-border">
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={14} className="text-muted-foreground" />
            <span className="text-xs text-muted-foreground">
              Available: {contact?.availability}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmergencyContact;
