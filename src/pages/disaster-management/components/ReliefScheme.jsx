import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ReliefScheme = ({ scheme, onApply }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getSchemeIcon = (category) => {
    switch (category) {
      case 'crop_insurance':
        return 'Shield';
      case 'financial_aid':
        return 'DollarSign';
      case 'seed_subsidy':
        return 'Sprout';
      case 'equipment_support':
        return 'Settings';
      default:
        return 'FileText';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'closing_soon':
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
            <div className="p-2 bg-primary/10 rounded-lg">
              <Icon name={getSchemeIcon(scheme?.category)} size={20} className="text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-heading font-semibold text-foreground mb-1">
                {scheme?.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-2">
                {scheme?.department}
              </p>
              <div className="flex items-center space-x-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(scheme?.status)}`}>
                  {scheme?.status?.replace('_', ' ')?.toUpperCase()}
                </span>
                <span className="text-xs text-muted-foreground">
                  Amount: ₹{scheme?.maxAmount?.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
          </Button>
        </div>

        <p className="text-sm text-foreground mb-3 leading-relaxed">
          {scheme?.description}
        </p>

        <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Icon name="Calendar" size={14} />
              <span>Deadline: {scheme?.deadline}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Users" size={14} />
              <span>{scheme?.beneficiaries} beneficiaries</span>
            </div>
          </div>
        </div>

        {isExpanded && (
          <div className="border-t border-border pt-4 space-y-4">
            <div>
              <h4 className="font-heading font-medium text-foreground mb-2 text-sm">
                Eligibility Criteria
              </h4>
              <ul className="space-y-1">
                {scheme?.eligibility?.map((criteria, index) => (
                  <li key={index} className="flex items-start space-x-2 text-sm">
                    <Icon name="Check" size={14} className="text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{criteria}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-medium text-foreground mb-2 text-sm">
                Required Documents
              </h4>
              <ul className="space-y-1">
                {scheme?.documents?.map((doc, index) => (
                  <li key={index} className="flex items-start space-x-2 text-sm">
                    <Icon name="FileText" size={14} className="text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-medium text-foreground mb-2 text-sm">
                Application Process
              </h4>
              <ol className="space-y-2">
                {scheme?.process?.map((step, index) => (
                  <li key={index} className="flex items-start space-x-3 text-sm">
                    <span className="flex items-center justify-center w-6 h-6 bg-primary text-primary-foreground rounded-full text-xs font-medium flex-shrink-0">
                      {index + 1}
                    </span>
                    <span className="text-muted-foreground">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}

        <div className="flex items-center space-x-3 mt-4">
          <Button
            variant="default"
            size="sm"
            onClick={() => onApply(scheme)}
            disabled={scheme?.status === 'closed'}
            className="flex-1"
            iconName="ExternalLink"
            iconSize={14}
          >
            Apply Online
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.open(scheme?.helplineUrl, '_blank')}
            iconName="Phone"
            iconSize={14}
          >
            Helpline
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ReliefScheme;