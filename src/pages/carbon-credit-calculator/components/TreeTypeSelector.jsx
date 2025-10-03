import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TreeTypeSelector = ({ selectedType, onTypeChange, language }) => {
  const treeTypes = [
    {
      id: 'eucalyptus',
      name: language === 'hi' ? 'नीलगिरी' : language === 'pa' ? 'ਨੀਲਗਿਰੀ' : 'Eucalyptus',
      scientificName: 'Eucalyptus globulus',
      co2PerTree: 22,
      growthPeriod: language === 'hi' ? '5-7 वर्ष' : language === 'pa' ? '5-7 ਸਾਲ' : '5-7 years',
      image: 'https://images.pexels.com/photos/1172675/pexels-photo-1172675.jpeg?auto=compress&cs=tinysrgb&w=400',
      benefits: language === 'hi' ? 
        ['तेज़ी से बढ़ता है', 'कम पानी चाहिए', 'अच्छी कमाई'] :
        language === 'pa' ? 
        ['ਤੇਜ਼ੀ ਨਾਲ ਵਧਦਾ ਹੈ', 'ਘੱਟ ਪਾਣੀ ਚਾਹੀਦਾ', 'ਚੰਗੀ ਕਮਾਈ'] :
        ['Fast growing', 'Low water requirement', 'Good returns']
    },
    {
      id: 'poplar',
      name: language === 'hi' ? 'पॉप्लर' : language === 'pa' ? 'ਪਾਪਲਰ' : 'Poplar',
      scientificName: 'Populus deltoides',
      co2PerTree: 18,
      growthPeriod: language === 'hi' ? '4-6 वर्ष' : language === 'pa' ? '4-6 ਸਾਲ' : '4-6 years',
      image: 'https://images.pexels.com/photos/1632790/pexels-photo-1632790.jpeg?auto=compress&cs=tinysrgb&w=400',
      benefits: language === 'hi' ? 
        ['उच्च CO₂ अवशोषण', 'मजबूत लकड़ी', 'बाज़ार में मांग'] :
        language === 'pa' ? 
        ['ਉੱਚ CO₂ ਸੋਖਣਾ', 'ਮਜ਼ਬੂਤ ਲੱਕੜ', 'ਮਾਰਕੀਟ ਵਿੱਚ ਮੰਗ'] :
        ['High CO₂ absorption', 'Strong timber', 'Market demand']
    }
  ];

  const getText = (key) => {
    const texts = {
      selectTreeType: {
        en: 'Select Tree Type',
        hi: 'पेड़ का प्रकार चुनें',
        pa: 'ਰੁੱਖ ਦੀ ਕਿਸਮ ਚੁਣੋ'
      },
      co2Absorption: {
        en: 'CO₂ Absorption',
        hi: 'CO₂ अवशोषण',
        pa: 'CO₂ ਸੋਖਣਾ'
      },
      kgPerYear: {
        en: 'kg/year per tree',
        hi: 'किग्रा/वर्ष प्रति पेड़',
        pa: 'ਕਿਲੋ/ਸਾਲ ਪ੍ਰਤੀ ਰੁੱਖ'
      },
      growthPeriod: {
        en: 'Growth Period',
        hi: 'विकास अवधि',
        pa: 'ਵਿਕਾਸ ਦੀ ਮਿਆਦ'
      }
    };
    return texts?.[key]?.[language] || texts?.[key]?.en || '';
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-agricultural-sm">
      <h3 className="text-lg font-heading font-semibold text-foreground mb-4 flex items-center">
        <Icon name="Trees" size={20} className="mr-2 text-primary" />
        {getText('selectTreeType')}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {treeTypes?.map((tree) => (
          <div
            key={tree?.id}
            onClick={() => onTypeChange(tree?.id)}
            className={`cursor-pointer rounded-lg border-2 transition-all duration-200 hover:shadow-agricultural-md ${
              selectedType === tree?.id
                ? 'border-primary bg-primary/5' :'border-border bg-card hover:border-primary/50'
            }`}
          >
            <div className="p-4">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={tree?.image}
                    alt={tree?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-body font-semibold text-foreground">
                      {tree?.name}
                    </h4>
                    {selectedType === tree?.id && (
                      <Icon name="CheckCircle" size={20} className="text-primary flex-shrink-0" />
                    )}
                  </div>
                  
                  <p className="text-sm font-caption text-muted-foreground italic mb-3">
                    {tree?.scientificName}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div className="text-center p-2 bg-muted rounded-lg">
                      <div className="text-lg font-semibold text-primary">
                        {tree?.co2PerTree}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {getText('kgPerYear')}
                      </div>
                    </div>
                    
                    <div className="text-center p-2 bg-muted rounded-lg">
                      <div className="text-sm font-semibold text-foreground">
                        {tree?.growthPeriod}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {getText('growthPeriod')}
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    {tree?.benefits?.map((benefit, index) => (
                      <div key={index} className="flex items-center text-sm text-muted-foreground">
                        <Icon name="Check" size={14} className="mr-2 text-success flex-shrink-0" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TreeTypeSelector;
