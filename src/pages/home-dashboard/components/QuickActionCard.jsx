import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActionCard = ({ action }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (action?.path) {
      navigate(action?.path);
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4 hover:shadow-agricultural-md transition-all duration-200">
      <div className="flex items-center justify-between mb-3">
        <div className={`flex items-center justify-center w-12 h-12 rounded-lg ${action?.bgColor}`}>
          <Icon name={action?.icon} size={24} color={action?.iconColor} />
        </div>
        {action?.badge && (
          <span className="bg-accent text-accent-foreground text-xs px-2 py-1 rounded-full font-medium">
            {action?.badge}
          </span>
        )}
      </div>
      <h3 className="font-heading font-semibold text-foreground mb-2">
        {action?.title}
      </h3>
      <p className="font-body text-sm text-muted-foreground mb-4 line-clamp-2">
        {action?.description}
      </p>
      <Button
        variant="outline"
        size="sm"
        onClick={handleClick}
        className="w-full"
        iconName="ArrowRight"
        iconPosition="right"
      >
        {action?.buttonText}
      </Button>
    </div>
  );
};

export default QuickActionCard;
