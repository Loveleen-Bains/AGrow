import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CropProtectionGuide = ({ guide, userCrops }) => {
  const [activePhase, setActivePhase] = useState('pre');
  const [checkedItems, setCheckedItems] = useState({});

  const phases = [
    { id: 'pre', label: 'Pre-Disaster', icon: 'AlertCircle' },
    { id: 'during', label: 'During Event', icon: 'Shield' },
    { id: 'post', label: 'Post-Disaster', icon: 'RefreshCw' }
  ];

  const handleCheckItem = (phaseId, itemId) => {
    const key = `${phaseId}-${itemId}`;
    setCheckedItems(prev => ({
      ...prev,
      [key]: !prev?.[key]
    }));
  };

  const getPhaseProgress = (phaseId) => {
    const phaseItems = guide?.phases?.[phaseId]?.actions || [];
    const checkedCount = phaseItems?.filter((_, index) => 
      checkedItems?.[`${phaseId}-${index}`]
    )?.length;
    return phaseItems?.length > 0 ? (checkedCount / phaseItems?.length) * 100 : 0;
  };

  const getCropIcon = (cropType) => {
    switch (cropType) {
      case 'wheat':
        return 'Wheat';
      case 'rice':
        return 'Sprout';
      case 'cotton':
        return 'Cloud';
      case 'sugarcane':
        return 'TreePine';
      default:
        return 'Leaf';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-agricultural-sm">
      <div className="p-4 border-b border-border">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Icon name="BookOpen" size={20} className="text-primary" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-foreground">
                {guide?.disasterType} Protection Guide
              </h3>
              <p className="text-sm text-muted-foreground">
                Applicable for: {guide?.applicableCrops?.join(', ')}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {guide?.applicableCrops?.map((crop, index) => (
              <div key={index} className="p-1 bg-muted rounded">
                <Icon name={getCropIcon(crop)} size={16} className="text-muted-foreground" />
              </div>
            ))}
          </div>
        </div>

        {/* Phase Navigation */}
        <div className="flex space-x-1 bg-muted rounded-lg p-1">
          {phases?.map((phase) => {
            const progress = getPhaseProgress(phase?.id);
            return (
              <button
                key={phase?.id}
                onClick={() => setActivePhase(phase?.id)}
                className={`flex-1 flex items-center justify-center space-x-2 py-2 px-3 rounded-md text-sm font-medium transition-all duration-200 relative ${
                  activePhase === phase?.id
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={phase?.icon} size={16} />
                <span>{phase?.label}</span>
                {progress > 0 && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-success text-success-foreground rounded-full flex items-center justify-center text-xs">
                    {Math.round(progress)}%
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
      <div className="p-4">
        {guide?.phases?.[activePhase] && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-heading font-medium text-foreground">
                {guide?.phases?.[activePhase]?.title}
              </h4>
              <span className="text-xs text-muted-foreground">
                {guide?.phases?.[activePhase]?.actions?.filter((_, index) => 
                  checkedItems?.[`${activePhase}-${index}`]
                )?.length} / {guide?.phases?.[activePhase]?.actions?.length} completed
              </span>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              {guide?.phases?.[activePhase]?.description}
            </p>

            <div className="space-y-3">
              <h5 className="font-heading font-medium text-foreground text-sm">
                Action Checklist
              </h5>
              <div className="space-y-2">
                {guide?.phases?.[activePhase]?.actions?.map((action, index) => {
                  const isChecked = checkedItems?.[`${activePhase}-${index}`];
                  return (
                    <div
                      key={index}
                      className={`flex items-start space-x-3 p-3 rounded-lg border transition-all duration-200 ${
                        isChecked
                          ? 'bg-success/5 border-success/20' :'bg-muted/30 border-border hover:bg-muted/50'
                      }`}
                    >
                      <button
                        onClick={() => handleCheckItem(activePhase, index)}
                        className={`flex items-center justify-center w-5 h-5 rounded border-2 transition-all duration-200 ${
                          isChecked
                            ? 'bg-success border-success text-success-foreground'
                            : 'border-muted-foreground hover:border-primary'
                        }`}
                      >
                        {isChecked && <Icon name="Check" size={12} />}
                      </button>
                      <div className="flex-1">
                        <p className={`text-sm ${isChecked ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                          {action?.task}
                        </p>
                        {action?.note && (
                          <p className="text-xs text-muted-foreground mt-1">
                            💡 {action?.note}
                          </p>
                        )}
                      </div>
                      {action?.priority === 'high' && (
                        <span className="px-2 py-1 bg-error/10 text-error text-xs rounded-full">
                          High Priority
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {guide?.phases?.[activePhase]?.tips && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <div className="flex items-start space-x-2">
                  <Icon name="Lightbulb" size={16} className="text-blue-600 mt-0.5" />
                  <div>
                    <h6 className="font-heading font-medium text-blue-800 text-sm mb-1">
                      Pro Tips
                    </h6>
                    <ul className="space-y-1">
                      {guide?.phases?.[activePhase]?.tips?.map((tip, index) => (
                        <li key={index} className="text-sm text-blue-700">
                          • {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="p-4 border-t border-border bg-muted/30">
        <div className="flex items-center justify-between">
          <div className="text-xs text-muted-foreground">
            Last updated: {guide?.lastUpdated}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            iconName="Download"
            iconSize={14}
          >
            Download Guide
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CropProtectionGuide;