import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import BottomNavigation from '../../components/ui/BottomNavigation';
import TreeTypeSelector from './components/TreeTypeSelector';
import CalculationInputs from './components/CalculationInputs';
import CarbonResults from './components/CarbonResults';
import BuyerDirectory from './components/BuyerDirectory';
import EducationalFAQ from './components/EducationalFAQ';
import SavedCalculations from './components/SavedCalculations';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const CarbonCreditCalculator = () => {
  const [language, setLanguage] = useState('en');
  const [selectedTreeType, setSelectedTreeType] = useState('eucalyptus');
  const [treeCount, setTreeCount] = useState(0);
  const [landArea, setLandArea] = useState(0);
  const [areaUnit, setAreaUnit] = useState('hectare');
  const [calculations, setCalculations] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const savedCalculationsRef = useRef();

  useEffect(() => {
    const savedLanguage = localStorage.getItem('agrow-language');
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }

    const handleLanguageChange = (event) => {
      setLanguage(event?.detail);
    };

    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  const getText = (key) => {
    const texts = {
      pageTitle: {
        en: 'Carbon Credit Calculator - AGrow Plus',
        hi: 'कार्बन क्रेडिट कैलकुलेटर - AGrow Plus',
        pa: 'ਕਾਰਬਨ ਕ੍ਰੈਡਿਟ ਕੈਲਕੁਲੇਟਰ - AGrow Plus'
      },
      pageDescription: {
        en: 'Calculate potential earnings from tree plantation and connect with verified carbon credit buyers. Estimate CO₂ absorption and carbon credit returns.',
        hi: 'पेड़ लगाने से संभावित आय की गणना करें और सत्यापित कार्बन क्रेडिट खरीदारों से जुड़ें। CO₂ अवशोषण और कार्बन क्रेडिट रिटर्न का अनुमान लगाएं।',
        pa: 'ਰੁੱਖ ਲਗਾਉਣ ਤੋਂ ਸੰਭਾਵਿਤ ਕਮਾਈ ਦੀ ਗਣਨਾ ਕਰੋ ਅਤੇ ਪ੍ਰਮਾਣਿਤ ਕਾਰਬਨ ਕ੍ਰੈਡਿਟ ਖਰੀਦਦਾਰਾਂ ਨਾਲ ਜੁੜੋ। CO₂ ਸੋਖਣ ਅਤੇ ਕਾਰਬਨ ਕ੍ਰੈਡਿਟ ਰਿਟਰਨ ਦਾ ਅਨੁਮਾਨ ਲਗਾਓ।'
      },
      mainTitle: {
        en: 'Carbon Credit Calculator',
        hi: 'कार्बन क्रेडिट कैलकुलेटर',
        pa: 'ਕਾਰਬਨ ਕ੍ਰੈਡਿਟ ਕੈਲਕੁਲੇਟਰ'
      },
      subtitle: {
        en: 'Calculate your potential earnings from tree plantation',
        hi: 'पेड़ लगाने से अपनी संभावित आय की गणना करें',
        pa: 'ਰੁੱਖ ਲਗਾਉਣ ਤੋਂ ਆਪਣੀ ਸੰਭਾਵਿਤ ਕਮਾਈ ਦੀ ਗਣਨਾ ਕਰੋ'
      },
      calculateButton: {
        en: 'Calculate Carbon Credits',
        hi: 'कार्बन क्रेडिट की गणना करें',
        pa: 'ਕਾਰਬਨ ਕ੍ਰੈਡਿਟ ਦੀ ਗਣਨਾ ਕਰੋ'
      },
      saveCalculation: {
        en: 'Save Calculation',
        hi: 'गणना सहेजें',
        pa: 'ਗਣਨਾ ਸੇਵ ਕਰੋ'
      },
      resetCalculation: {
        en: 'Reset',
        hi: 'रीसेट करें',
        pa: 'ਰੀਸੈੱਟ ਕਰੋ'
      }
    };
    return texts?.[key]?.[language] || texts?.[key]?.en || '';
  };

  const calculateCarbonCredits = () => {
    if (treeCount === 0) return;

    const treeTypes = {
      eucalyptus: { co2PerTree: 22, name: 'Eucalyptus' },
      poplar: { co2PerTree: 18, name: 'Poplar' }
    };

    const selectedTree = treeTypes?.[selectedTreeType];
    const totalCo2Absorption = (treeCount * selectedTree?.co2PerTree) / 1000; // Convert to tonnes
    
    // Market price ranges in INR per tonne CO₂
    const pricePerTonneLow = 2500;
    const pricePerTonneHigh = 3500;
    
    const annualEarningsLow = totalCo2Absorption * pricePerTonneLow;
    const annualEarningsHigh = totalCo2Absorption * pricePerTonneHigh;

    const calculationResults = {
      treeType: selectedTree?.name,
      co2PerTree: selectedTree?.co2PerTree,
      totalCo2Absorption,
      pricePerTonneLow,
      pricePerTonneHigh,
      annualEarningsLow,
      annualEarningsHigh
    };

    setCalculations(calculationResults);
    setShowResults(true);
  };

  const saveCurrentCalculation = () => {
    if (calculations && savedCalculationsRef?.current) {
      const calculationData = {
        treeType: selectedTreeType,
        treeCount,
        landArea,
        areaUnit,
        calculations
      };
      savedCalculationsRef?.current?.saveCalculation(calculationData);
    }
  };

  const loadCalculation = (savedCalculation) => {
    setSelectedTreeType(savedCalculation?.treeType);
    setTreeCount(savedCalculation?.treeCount);
    setLandArea(savedCalculation?.landArea);
    setAreaUnit(savedCalculation?.areaUnit);
    setCalculations(savedCalculation?.calculations);
    setShowResults(true);
  };

  const resetCalculation = () => {
    setSelectedTreeType('eucalyptus');
    setTreeCount(0);
    setLandArea(0);
    setAreaUnit('hectare');
    setCalculations(null);
    setShowResults(false);
  };

  return (
    <>
      <Helmet>
        <title>{getText('pageTitle')}</title>
        <meta name="description" content={getText('pageDescription')} />
        <meta name="keywords" content="carbon credit, tree plantation, CO2 absorption, farming, agriculture, Punjab" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16 pb-20 px-4">
          <div className="max-w-7xl mx-auto">
            {/* Page Header */}
            <div className="text-center mb-8">
              <div className="flex items-center justify-center mb-4">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="Leaf" size={32} color="white" />
                </div>
              </div>
              <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-2">
                {getText('mainTitle')}
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {getText('subtitle')}
              </p>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Inputs */}
              <div className="lg:col-span-2 space-y-6">
                <TreeTypeSelector
                  selectedType={selectedTreeType}
                  onTypeChange={setSelectedTreeType}
                  language={language}
                />

                <CalculationInputs
                  treeCount={treeCount}
                  onTreeCountChange={setTreeCount}
                  landArea={landArea}
                  onLandAreaChange={setLandArea}
                  areaUnit={areaUnit}
                  onAreaUnitChange={setAreaUnit}
                  language={language}
                />

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4">
                  <Button
                    variant="default"
                    onClick={calculateCarbonCredits}
                    disabled={treeCount === 0}
                    iconName="Calculator"
                    iconPosition="left"
                    className="flex-1 sm:flex-none"
                  >
                    {getText('calculateButton')}
                  </Button>

                  {showResults && calculations && (
                    <>
                      <Button
                        variant="outline"
                        onClick={saveCurrentCalculation}
                        iconName="Save"
                        iconPosition="left"
                      >
                        {getText('saveCalculation')}
                      </Button>

                      <Button
                        variant="ghost"
                        onClick={resetCalculation}
                        iconName="RotateCcw"
                        iconPosition="left"
                      >
                        {getText('resetCalculation')}
                      </Button>
                    </>
                  )}
                </div>
              </div>

              {/* Right Column - Saved Calculations */}
              <div className="space-y-6">
                <SavedCalculations
                  ref={savedCalculationsRef}
                  language={language}
                  onLoadCalculation={loadCalculation}
                />
              </div>
            </div>

            {/* Results Section */}
            {showResults && (
              <div className="mt-8">
                <CarbonResults
                  treeType={selectedTreeType}
                  treeCount={treeCount}
                  calculations={calculations}
                  language={language}
                />
              </div>
            )}

            {/* Buyer Directory */}
            <div className="mt-8">
              <BuyerDirectory language={language} />
            </div>

            {/* Educational FAQ */}
            <div className="mt-8">
              <EducationalFAQ language={language} />
            </div>
          </div>
        </main>

        <BottomNavigation />
      </div>
    </>
  );
};

export default CarbonCreditCalculator;
