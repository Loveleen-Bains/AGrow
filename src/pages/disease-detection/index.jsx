import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import BottomNavigation from '../../components/ui/BottomNavigation';
import CameraInterface from './components/CameraInterface';
import LoadingAnalysis from './components/LoadingAnalysis';
import AnalysisResults from './components/AnalysisResults';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import { analyzeImageForDisease, validateImageForAnalysis } from '../../services/diseaseDetectionService';

const DiseaseDetection = () => {
  const [selectedCrop, setSelectedCrop] = useState('');
  const [capturedImage, setCapturedImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [savedResults, setSavedResults] = useState([]);
  const [analysisError, setAnalysisError] = useState(null);
  const navigate = useNavigate();

  const translations = {
    en: {
      title: 'AI Disease Detection',
      subtitle: 'Advanced AI-powered crop disease identification and treatment recommendations',
      recentScans: 'Recent Scans',
      noRecentScans: 'No recent scans available',
      viewAll: 'View All Saved Results',
      tips: 'Tips for Better Results',
      tipsList: [
        'Ensure good lighting when capturing images',
        'Focus on affected plant parts clearly',
        'Select the correct crop type before scanning',
        'Capture multiple angles if disease is unclear'
      ],
      analysisError: 'Analysis Error',
      retryAnalysis: 'Retry Analysis',
      poweredBy: 'Powered by OpenAI GPT-4 Vision'
    },
    hi: {
      title: 'AI रोग पहचान',
      subtitle: 'उन्नत AI-संचालित फसल रोग पहचान और उपचार सुझाव',
      recentScans: 'हाल के स्कैन',
      noRecentScans: 'कोई हाल के स्कैन उपलब्ध नहीं',
      viewAll: 'सभी सहेजे गए परिणाम देखें',
      tips: 'बेहतर परिणामों के लिए सुझाव',
      tipsList: [
        'तस्वीर लेते समय अच्छी रोशनी सुनिश्चित करें',
        'प्रभावित पौधे के हिस्सों पर स्पष्ट रूप से फोकस करें',
        'स्कैन करने से पहले सही फसल का प्रकार चुनें',
        'यदि रोग स्पष्ट नहीं है तो कई कोणों से तस्वीर लें'
      ],
      analysisError: 'विश्लेषण त्रुटि',
      retryAnalysis: 'विश्लेषण पुनः करें',
      poweredBy: 'OpenAI GPT-4 Vision द्वारा संचालित'
    },
    pa: {
      title: 'AI ਬਿਮਾরੀ ਪਛਾਣ',
      subtitle: 'ਉੱਨਤ AI-ਸੰਚਾਲਿਤ ਫасਲ ਬਿਮਾরੀ ਪਛਾਣ ਅਤੇ ਇਲਾਜ ਸੁਝਾਅ',
      recentScans: 'ਹਾਲ ਦੇ ਸਕੈਨ',
      noRecentScans: 'ਕੋਈ ਹਾਲ ਦੇ ਸਕੈਨ ਉपਲबਧ ਨਹੀਂ',
      viewAll: 'ਸਾরੇ ਸੇਵ ਕੀਤੇ ਨਤੀਜੇ ਦੇਖੋ',
      tips: 'बਿਹਤর ਨਤੀਜਿਆਂ ਲਈ ਸੁਝਾਅ',
      tipsList: [
        'ਤасਵੀ르 ਖਿੱਚਦੇ ਸमੇਂ ਚੰਗੀ ਰੋਸ਼ਨੀ ਯਕੀਨੀ ਬਣਾਓ',
        'ਪ੍르ਭਾਵਿਤ ਪੌਧੇ ਦੀ ਹਿੱਸਿਆਂ ਤੋ ਸਪਸ਼ਟ ਰੂਪ ਵਿੱਚ ਫੋਕਸ ਕরੋ',
        'ਸਕੈਨ ਕরਨ ਤੋਂ ਪਹਿਲਾਂ ਸਹੀ ਫасਲ ਦੀ ਕਿਸਮ ਚੁਣੋ',
        'ਜੇ ਬਿਮਾরੀ ਸपас਼ਟ ਨਹੀਂ ਹੈ ਤਾਂ ਕਈ ਕੋਣਾਂ ਤੋਂ ਤасਵੀ르 ਲਓ'
      ],
      analysisError: 'ਵਿਸ਼ਲੇਸ਼ਣ ਗਲਤੀ',
      retryAnalysis: 'ਵਿस਼ਲੇस਼ਣ ਦੁਬਾਰਾ ਕরੋ',
      poweredBy: 'OpenAI GPT-4 Vision ਦੁਆਰਾ ਸੰਚਾਲਿਤ'
    }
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
    // Load saved results from localStorage
    const saved = localStorage.getItem('agrow-saved-scans');
    if (saved) {
      try {
        setSavedResults(JSON.parse(saved));
      } catch (error) {
        console.error('Error loading saved results:', error);
        setSavedResults([]);
      }
    }
  }, []);

  const t = translations?.[currentLanguage] || translations?.en;

  const handleImageCapture = async (imageFile) => {
    if (!selectedCrop) {
      alert('Please select a crop type before analyzing');
      return;
    }

    // Validate image
    const validation = validateImageForAnalysis(imageFile);
    if (!validation?.isValid) {
      alert(validation?.error);
      return;
    }

    setCapturedImage(imageFile);
    setIsAnalyzing(true);
    setAnalysisError(null);

    try {
      // Use OpenAI to analyze the image
      const results = await analyzeImageForDisease(imageFile, selectedCrop);
      
      setAnalysisResults({
        ...results,
        cropType: selectedCrop,
        timestamp: new Date()?.toISOString()
      });
    } catch (error) {
      console.error('Analysis failed:', error);
      setAnalysisError(error?.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleRetryAnalysis = async () => {
    if (capturedImage && selectedCrop) {
      await handleImageCapture(capturedImage);
    }
  };

  const handleSaveResult = (resultData) => {
    const newResult = {
      id: Date.now(),
      ...resultData,
      cropType: selectedCrop
    };
    
    const updatedResults = [newResult, ...savedResults]?.slice(0, 10); // Keep only last 10
    setSavedResults(updatedResults);
    localStorage.setItem('agrow-saved-scans', JSON.stringify(updatedResults));
    
    // Show success message (you could add a toast notification here)
    alert('Result saved successfully!');
  };

  const handleNewScan = () => {
    setCapturedImage(null);
    setAnalysisResults(null);
    setIsAnalyzing(false);
    setSelectedCrop('');
    setAnalysisError(null);
  };

  const renderMainContent = () => {
    if (isAnalyzing) {
      return <LoadingAnalysis cropType={selectedCrop} />;
    }

    if (analysisError) {
      return (
        <div className="bg-card rounded-lg border border-destructive/50 shadow-agricultural p-6">
          <div className="text-center">
            <Icon name="AlertCircle" size={48} color="var(--color-destructive)" className="mx-auto mb-4" />
            <h3 className="text-lg font-heading font-semibold text-destructive mb-2">
              {t?.analysisError}
            </h3>
            <p className="text-muted-foreground mb-4">{analysisError}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                onClick={handleRetryAnalysis}
                iconName="RotateCcw"
                disabled={!capturedImage}
              >
                {t?.retryAnalysis}
              </Button>
              <Button
                variant="outline"
                onClick={handleNewScan}
                iconName="Camera"
              >
                Try New Image
              </Button>
            </div>
          </div>
        </div>
      );
    }

    if (analysisResults) {
      return (
        <AnalysisResults
          imageFile={capturedImage}
          analysisData={analysisResults}
          onSaveResult={handleSaveResult}
          onNewScan={handleNewScan}
        />
      );
    }

    return (
      <div className="space-y-6">
        <CameraInterface
          selectedCrop={selectedCrop}
          onCropChange={setSelectedCrop}
          onImageCapture={handleImageCapture}
          isAnalyzing={isAnalyzing}
        />

        {/* AI Powered Badge */}
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-full text-sm">
            <Icon name="Sparkles" size={16} />
            <span>{t?.poweredBy}</span>
          </div>
        </div>

        {/* Tips Section */}
        <div className="bg-card rounded-lg border border-border shadow-agricultural p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Icon name="Lightbulb" size={20} color="var(--color-accent)" />
            <h3 className="text-lg font-heading font-semibold text-foreground">
              {t?.tips}
            </h3>
          </div>
          <ul className="space-y-2">
            {t?.tipsList?.map((tip, index) => (
              <li key={index} className="flex items-start space-x-2">
                <Icon name="CheckCircle" size={16} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Recent Scans */}
        {savedResults?.length > 0 && (
          <div className="bg-card rounded-lg border border-border shadow-agricultural p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-heading font-semibold text-foreground">
                {t?.recentScans}
              </h3>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/bookmarks')}
                iconName="ExternalLink"
                iconPosition="right"
              >
                {t?.viewAll}
              </Button>
            </div>
            <div className="space-y-3">
              {savedResults?.slice(0, 3)?.map((result) => (
                <div key={result?.id} className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                  <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name="Leaf" size={20} color="var(--color-primary)" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-medium text-foreground">{result?.disease}</h4>
                    <p className="text-xs text-muted-foreground">
                      {result?.cropType} • {new Date(result?.timestamp)?.toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-xs text-success font-medium">
                    {result?.confidence}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-2">
              {t?.title}
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t?.subtitle}
            </p>
          </div>

          {/* Main Content */}
          {renderMainContent()}
        </div>
      </main>
      <BottomNavigation />
    </div>
  );
};

export default DiseaseDetection;