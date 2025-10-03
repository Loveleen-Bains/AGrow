import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CalculationInputs = ({ 
  treeCount, 
  onTreeCountChange, 
  landArea, 
  onLandAreaChange, 
  areaUnit, 
  onAreaUnitChange,
  language 
}) => {
  const getText = (key) => {
    const texts = {
      calculationInputs: {
        en: 'Calculation Inputs',
        hi: 'गणना इनपुट',
        pa: 'ਗਣਨਾ ਇਨਪੁਟ'
      },
      numberOfTrees: {
        en: 'Number of Trees',
        hi: 'पेड़ों की संख्या',
        pa: 'ਰੁੱਖਾਂ ਦੀ ਗਿਣਤੀ'
      },
      enterTreeCount: {
        en: 'Enter tree count',
        hi: 'पेड़ों की संख्या दर्ज करें',
        pa: 'ਰੁੱਖਾਂ ਦੀ ਗਿਣਤੀ ਦਰਜ ਕਰੋ'
      },
      landArea: {
        en: 'Land Area',
        hi: 'भूमि क्षेत्र',
        pa: 'ਜ਼ਮੀਨ ਦਾ ਖੇਤਰ'
      },
      enterLandArea: {
        en: 'Enter land area',
        hi: 'भूमि क्षेत्र दर्ज करें',
        pa: 'ਜ਼ਮੀਨ ਦਾ ਖੇਤਰ ਦਰਜ ਕਰੋ'
      },
      hectares: {
        en: 'Hectares',
        hi: 'हेक्टेयर',
        pa: 'ਹੈਕਟੇਅਰ'
      },
      acres: {
        en: 'Acres',
        hi: 'एकड़',
        pa: 'ਏਕੜ'
      },
      treesPerHectare: {
        en: 'trees per hectare',
        hi: 'पेड़ प्रति हेक्टेयर',
        pa: 'ਰੁੱਖ ਪ੍ਰਤੀ ਹੈਕਟੇਅਰ'
      },
      recommendedDensity: {
        en: 'Recommended planting density: 400-600',
        hi: 'अनुशंसित रोपण घनत्व: 400-600',
        pa: 'ਸਿਫਾਰਸ਼ੀ ਰੋਪਣ ਘਣਤਾ: 400-600'
      }
    };
    return texts?.[key]?.[language] || texts?.[key]?.en || '';
  };

  const handleTreeCountChange = (increment) => {
    const newCount = Math.max(0, treeCount + increment);
    onTreeCountChange(newCount);
  };

  const convertArea = (area, fromUnit, toUnit) => {
    if (fromUnit === toUnit) return area;
    if (fromUnit === 'hectare' && toUnit === 'acre') {
      return area * 2.47105;
    }
    if (fromUnit === 'acre' && toUnit === 'hectare') {
      return area / 2.47105;
    }
    return area;
  };

  const getTreeDensity = () => {
    if (landArea > 0) {
      const areaInHectares = areaUnit === 'acre' ? landArea / 2.47105 : landArea;
      return Math.round(treeCount / areaInHectares);
    }
    return 0;
  };

  const treeDensity = getTreeDensity();

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-agricultural-sm">
      <h3 className="text-lg font-heading font-semibold text-foreground mb-4 flex items-center">
        <Icon name="Calculator" size={20} className="mr-2 text-primary" />
        {getText('calculationInputs')}
      </h3>
      <div className="space-y-6">
        {/* Tree Count Input */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            {getText('numberOfTrees')}
          </label>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              size="icon"
              onClick={() => handleTreeCountChange(-10)}
              disabled={treeCount <= 0}
            >
              <Icon name="Minus" size={16} />
            </Button>
            
            <div className="flex-1">
              <Input
                type="number"
                value={treeCount}
                onChange={(e) => onTreeCountChange(Math.max(0, parseInt(e?.target?.value) || 0))}
                placeholder={getText('enterTreeCount')}
                className="text-center"
                min="0"
              />
            </div>
            
            <Button
              variant="outline"
              size="icon"
              onClick={() => handleTreeCountChange(10)}
            >
              <Icon name="Plus" size={16} />
            </Button>
          </div>
        </div>

        {/* Land Area Input */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            {getText('landArea')}
          </label>
          <div className="flex items-center space-x-3">
            <div className="flex-1">
              <Input
                type="number"
                value={landArea}
                onChange={(e) => onLandAreaChange(Math.max(0, parseFloat(e?.target?.value) || 0))}
                placeholder={getText('enterLandArea')}
                min="0"
                step="0.1"
              />
            </div>
            
            <div className="flex bg-muted rounded-lg p-1">
              <button
                onClick={() => onAreaUnitChange('hectare')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  areaUnit === 'hectare' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                {getText('hectares')}
              </button>
              <button
                onClick={() => onAreaUnitChange('acre')}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  areaUnit === 'acre' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground'
                }`}
              >
                {getText('acres')}
              </button>
            </div>
          </div>
          
          {/* Area Conversion Display */}
          {landArea > 0 && (
            <div className="mt-2 text-sm text-muted-foreground">
              {areaUnit === 'hectare' ? (
                `≈ ${convertArea(landArea, 'hectare', 'acre')?.toFixed(2)} ${getText('acres')}`
              ) : (
                `≈ ${convertArea(landArea, 'acre', 'hectare')?.toFixed(2)} ${getText('hectares')}`
              )}
            </div>
          )}
        </div>

        {/* Tree Density Display */}
        {landArea > 0 && treeCount > 0 && (
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-lg font-semibold text-foreground">
                  {treeDensity?.toLocaleString('en-IN')}
                </div>
                <div className="text-sm text-muted-foreground">
                  {getText('treesPerHectare')}
                </div>
              </div>
              <div className={`flex items-center ${
                treeDensity >= 400 && treeDensity <= 600 ? 'text-success' : 'text-warning'
              }`}>
                <Icon 
                  name={treeDensity >= 400 && treeDensity <= 600 ? 'CheckCircle' : 'AlertCircle'} 
                  size={20} 
                  className="mr-1" 
                />
              </div>
            </div>
            <div className="text-xs text-muted-foreground mt-2">
              {getText('recommendedDensity')}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CalculationInputs;
