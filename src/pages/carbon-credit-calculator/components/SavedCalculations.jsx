import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SavedCalculations = ({ language, onLoadCalculation, onSaveCalculation }) => {
  const [savedCalculations, setSavedCalculations] = useState([]);
  const [showSaved, setShowSaved] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('agrow-carbon-calculations');
    if (saved) {
      setSavedCalculations(JSON.parse(saved));
    }
  }, []);

  const getText = (key) => {
    const texts = {
      savedCalculations: {
        en: 'Saved Calculations',
        hi: 'सहेजी गई गणनाएं',
        pa: 'ਸੇਵ ਕੀਤੀਆਂ ਗਣਨਾਵਾਂ'
      },
      noSavedCalculations: {
        en: 'No saved calculations yet',
        hi: 'अभी तक कोई गणना सहेजी नहीं गई',
        pa: 'ਅਜੇ ਤੱਕ ਕੋਈ ਗਣਨਾ ਸੇਵ ਨਹੀਂ ਕੀਤੀ'
      },
      load: {
        en: 'Load',
        hi: 'लोड करें',
        pa: 'ਲੋਡ ਕরੋ'
      },
      delete: {
        en: 'Delete',
        hi: 'हटाएं',
        pa: 'ਮਿਟਾਓ'
      },
      trees: {
        en: 'trees',
        hi: 'पेड़',
        pa: '-rock-out'
      },
      savedOn: {
        en: 'Saved on',
        hi: 'सहेजा गया',
        pa: 'Saved on'
      }
    };
    return texts?.[key]?.[language] || texts?.[key]?.en || '';
  };

  const saveCalculation = (calculationData) => {
    const newCalculation = {
      id: Date.now(),
      ...calculationData,
      savedAt: new Date()?.toISOString(),
      name: `${calculationData?.treeType} - ${calculationData?.treeCount} ${getText('trees')}`
    };

    const updated = [newCalculation, ...savedCalculations?.slice(0, 9)]; // Keep only 10 most recent
    setSavedCalculations(updated);
    localStorage.setItem('agrow-carbon-calculations', JSON.stringify(updated));
  };

  // Expose save function to parent component through callback
  useEffect(() => {
    if (onSaveCalculation) {
      onSaveCalculation(saveCalculation);
    }
  }, [onSaveCalculation]);

  const deleteCalculation = (id) => {
    const updated = savedCalculations?.filter(calc => calc?.id !== id);
    setSavedCalculations(updated);
    localStorage.setItem('agrow-carbon-calculations', JSON.stringify(updated));
  };

  const loadCalculation = (calculation) => {
    onLoadCalculation?.(calculation);
    setShowSaved(false);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString(language === 'hi' ? 'hi-IN' : language === 'pa' ? 'pa-IN' : 'en-IN');
  };

  if (!showSaved) {
    return (
      <Button
        variant="outline"
        onClick={() => setShowSaved(true)}
        className="flex items-center"
        iconName="History"
        iconPosition="left"
      >
        {getText('savedCalculations')} ({savedCalculations?.length})
      </Button>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-agricultural-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-foreground flex items-center">
          <Icon name="History" size={20} className="mr-2 text-primary" />
          {getText('savedCalculations')}
        </h3>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setShowSaved(false)}
        >
          <Icon name="X" size={20} />
        </Button>
      </div>
      {savedCalculations?.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          <Icon name="Calculator" size={48} className="mx-auto mb-4 opacity-50" />
          <p>{getText('noSavedCalculations')}</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {savedCalculations?.map((calculation) => (
            <div
              key={calculation?.id}
              className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border hover:bg-muted/50 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <Icon name="Trees" size={16} className="text-primary flex-shrink-0" />
                  <span className="font-medium text-foreground truncate">
                    {calculation?.name}
                  </span>
                </div>
                
                <div className="text-sm text-muted-foreground">
                  {calculation?.landArea} {calculation?.areaUnit} • 
                  ₹{calculation?.calculations?.annualEarningsLow?.toLocaleString('en-IN')} - 
                  ₹{calculation?.calculations?.annualEarningsHigh?.toLocaleString('en-IN')}/year
                </div>
                
                <div className="text-xs text-muted-foreground mt-1">
                  {getText('savedOn')} {formatDate(calculation?.savedAt)}
                </div>
              </div>
              
              <div className="flex items-center space-x-2 ml-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => loadCalculation(calculation)}
                >
                  {getText('load')}
                </Button>
                
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => deleteCalculation(calculation?.id)}
                  className="text-error hover:text-error hover:bg-error/10"
                >
                  <Icon name="Trash2" size={16} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedCalculations;
