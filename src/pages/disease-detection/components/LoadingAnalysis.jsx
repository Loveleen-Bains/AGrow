import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const LoadingAnalysis = ({ cropType }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [currentLanguage, setCurrentLanguage] = useState('en');

  const translations = {
    en: {
      analyzing: 'Analyzing Your Crop Image',
      steps: [
        'Processing image quality...',
        'Identifying crop features...',
        'Detecting diseases and pests...',
        'Generating treatment recommendations...',
        'Finalizing analysis results...'
      ],
      pleaseWait: 'Please wait while our AI analyzes your image',
      cropType: 'Crop Type'
    },
    hi: {
      analyzing: 'आपकी फसल की छवि का विश्लेषण',
      steps: [
        'छवि गुणवत्ता की जांच कर रहे हैं...',
        'फसल की विशेषताओं की पहचान कर रहे हैं...',
        'रोग और कीटों का पता लगा रहे हैं...',
        'उपचार सुझाव तैयार कर रहे हैं...',
        'विश्लेषण परिणाम को अंतिम रूप दे रहे हैं...'
      ],
      pleaseWait: 'कृपया प्रतीक्षा करें जब तक हमारा AI आपकी छवि का विश्लेषण करता है',
      cropType: 'फसल का प्रकार'
    },
    pa: {
      analyzing: 'ਤੁਹਾਡੀ ਫਸਲ ਦੀ ਤਸਵੀਰ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ',
      steps: [
        'ਤਸਵੀਰ ਦੀ ਗੁਣਵੱਤਾ ਦੀ ਜਾਂਚ ਕਰ ਰਹੇ ਹਾਂ...',
        'ਫਸਲ ਦੀਆਂ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਦੀ ਪਛਾਣ ਕਰ ਰਹੇ ਹਾਂ...',
        'ਬਿਮਾਰੀਆਂ ਅਤੇ ਕੀੜਿਆਂ ਦਾ ਪਤਾ ਲਗਾ ਰਹੇ ਹਾਂ...',
        'ਇਲਾਜ ਦੇ ਸੁਝਾਅ ਤਿਆਰ ਕਰ ਰਹੇ ਹਾਂ...',
        'ਵਿਸ਼ਲੇਸ਼ਣ ਨਤੀਜਿਆਂ ਨੂੰ ਅੰਤਿਮ ਰੂਪ ਦੇ ਰਹੇ ਹਾਂ...'
      ],
      pleaseWait: 'ਕਿਰਪਾ ਕਰਕੇ ਉਡੀਕ ਕਰੋ ਜਦੋਂ ਤਕ ਸਾਡਾ AI ਤੁਹਾਡੀ ਤਸਵੀਰ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਦਾ ਹੈ',
      cropType: 'ਫਸਲ ਦੀ ਕਿਸਮ'
    }
  };

  const cropNames = {
    wheat: { en: 'Wheat', hi: 'गेहूं', pa: 'ਕਣਕ' },
    rice: { en: 'Rice', hi: 'चावल', pa: 'ਚਾਵਲ' },
    maize: { en: 'Maize', hi: 'मक्का', pa: 'ਮੱਕੀ' },
    sugarcane: { en: 'Sugarcane', hi: 'गन्ना', pa: 'ਗੰਨਾ' },
    cotton: { en: 'Cotton', hi: 'कपास', pa: 'ਕਪਾਹ' }
  };

  useEffect(() => {
    const savedLanguage = localStorage.getItem('agrow-language') || 'en';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail);
    };

    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % translations?.[currentLanguage]?.steps?.length);
    }, 1500);

    return () => clearInterval(interval);
  }, [currentLanguage]);

  const t = translations?.[currentLanguage] || translations?.en;

  return (
    <div className="bg-card rounded-lg border border-border shadow-agricultural p-8">
      <div className="text-center space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-xl font-heading font-semibold text-foreground mb-2">
            {t?.analyzing}
          </h2>
          <p className="text-sm text-muted-foreground">
            {t?.pleaseWait}
          </p>
        </div>

        {/* Crop Info */}
        {cropType && (
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-primary bg-opacity-10 rounded-full">
            <Icon name="Leaf" size={16} color="var(--color-primary)" />
            <span className="text-sm font-medium text-primary">
              {t?.cropType}: {cropNames?.[cropType]?.[currentLanguage] || cropType}
            </span>
          </div>
        )}

        {/* Loading Animation */}
        <div className="flex justify-center">
          <div className="relative">
            {/* Outer Ring */}
            <div className="w-24 h-24 border-4 border-muted rounded-full"></div>
            
            {/* Spinning Ring */}
            <div className="absolute inset-0 w-24 h-24 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            
            {/* Center Icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <Icon name="Search" size={24} color="white" />
              </div>
            </div>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="space-y-4">
          <div className="flex justify-center">
            <div className="flex space-x-2">
              {t?.steps?.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index <= currentStep ? 'bg-primary' : 'bg-muted'
                  }`}
                />
              ))}
            </div>
          </div>
          
          <div className="min-h-[24px] flex items-center justify-center">
            <p className="text-sm text-muted-foreground animate-pulse">
              {t?.steps?.[currentStep]}
            </p>
          </div>
        </div>

        {/* AI Processing Indicators */}
        <div className="grid grid-cols-3 gap-4 pt-4">
          <div className="flex flex-col items-center space-y-2">
            <div className="w-10 h-10 bg-success bg-opacity-10 rounded-full flex items-center justify-center">
              <Icon name="Eye" size={20} color="var(--color-success)" />
            </div>
            <span className="text-xs text-muted-foreground">Image Recognition</span>
          </div>
          
          <div className="flex flex-col items-center space-y-2">
            <div className="w-10 h-10 bg-warning bg-opacity-10 rounded-full flex items-center justify-center">
              <Icon name="Brain" size={20} color="var(--color-warning)" />
            </div>
            <span className="text-xs text-muted-foreground">AI Analysis</span>
          </div>
          
          <div className="flex flex-col items-center space-y-2">
            <div className="w-10 h-10 bg-accent bg-opacity-10 rounded-full flex items-center justify-center">
              <Icon name="FileText" size={20} color="var(--color-accent)" />
            </div>
            <span className="text-xs text-muted-foreground">Report Generation</span>
          </div>
        </div>

        {/* Estimated Time */}
        <div className="pt-4 border-t border-border">
          <p className="text-xs text-muted-foreground">
            Estimated time: 15-30 seconds
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoadingAnalysis;
