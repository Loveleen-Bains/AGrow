import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Image from '../../../components/AppImage';

const AnalysisResults = ({ imageFile, analysisData, onSaveResult, onNewScan }) => {
  const [showTreatments, setShowTreatments] = useState(false);
  const [notes, setNotes] = useState('');
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [imageUrl, setImageUrl] = useState('');

  const translations = {
    en: {
      analysisResults: 'Analysis Results',
      confidence: 'Confidence',
      symptoms: 'Symptoms',
      treatments: 'Treatment Options',
      naturalSolutions: 'Natural/Organic Solutions',
      chemicalSolutions: 'Chemical Solutions',
      preventionTips: 'Prevention Tips',
      relatedArticles: 'Related Articles',
      saveResult: 'Save Result',
      newScan: 'New Scan',
      addNotes: 'Add Notes (Optional)',
      saved: 'Saved!',
      dosage: 'Dosage',
      application: 'Application Method',
      readMore: 'Read More',
      showLess: 'Show Less'
    },
    hi: {
      analysisResults: 'विश्लेषण परिणाम',
      confidence: 'विश्वसनीयता',
      symptoms: 'लक्षण',
      treatments: 'उपचार विकल्प',
      naturalSolutions: 'प्राकृतिक/जैविक समाधान',
      chemicalSolutions: 'रासायनिक समाधान',
      preventionTips: 'रोकथाम के उपाय',
      relatedArticles: 'संबंधित लेख',
      saveResult: 'परिणाम सहेजें',
      newScan: 'नया स्कैन',
      addNotes: 'नोट्स जोड़ें (वैकल्पिक)',
      saved: 'सहेजा गया!',
      dosage: 'खुराक',
      application: 'उपयोग की विधि',
      readMore: 'और पढ़ें',
      showLess: 'कम दिखाएं'
    },
    pa: {
      analysisResults: 'ਵਿਸ਼ਲੇਸ਼ਣ ਨਤੀਜੇ',
      confidence: 'ਭਰੋਸਾ',
      symptoms: 'ਲੱਛਣ',
      treatments: 'ਇਲਾਜ ਦੇ ਵਿਕਲਪ',
      naturalSolutions: 'ਕੁਦਰਤੀ/ਜੈਵਿਕ ਹੱਲ',
      chemicalSolutions: 'ਰਸਾਇਣਕ ਹੱਲ',
      preventionTips: 'ਰੋਕਥਾਮ ਦੇ ਉਪਾਅ',
      relatedArticles: 'ਸੰਬੰਧਿਤ ਲੇਖ',
      saveResult: 'ਨਤੀਜਾ ਸੇਵ ਕਰੋ',
      newScan: 'ਨਵਾਂ ਸਕੈਨ',
      addNotes: 'ਨੋਟਸ ਜੋੜੋ (ਵਿਕਲਪਿਕ)',
      saved: 'ਸੇਵ ਹੋ ਗਿਆ!',
      dosage: 'ਖੁਰਾਕ',
      application: 'ਵਰਤਣ ਦਾ ਤਰੀਕਾ',
      readMore: 'ਹੋਰ ਪੜ੍ਹੋ',
      showLess: 'ਘੱਟ ਦਿਖਾਓ'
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
    if (imageFile) {
      const url = URL.createObjectURL(imageFile);
      setImageUrl(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [imageFile]);

  const t = translations?.[currentLanguage] || translations?.en;

  const handleSave = () => {
    onSaveResult({
      ...analysisData,
      notes,
      timestamp: new Date()?.toISOString(),
      imageUrl
    });
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 80) return 'text-success';
    if (confidence >= 60) return 'text-warning';
    return 'text-error';
  };

  if (!analysisData) return null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          {t?.analysisResults}
        </h2>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onNewScan}
            iconName="Camera"
            iconPosition="left"
          >
            {t?.newScan}
          </Button>
        </div>
      </div>
      {/* Image and Basic Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Captured Image */}
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="aspect-square bg-muted rounded-lg overflow-hidden">
            {imageUrl && (
              <Image
                src={imageUrl}
                alt="Captured crop image"
                className="w-full h-full object-cover"
              />
            )}
          </div>
        </div>

        {/* Analysis Summary */}
        <div className="bg-card rounded-lg border border-border p-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                {analysisData?.disease}
              </h3>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">{t?.confidence}:</span>
                <span className={`text-sm font-medium ${getConfidenceColor(analysisData?.confidence)}`}>
                  {analysisData?.confidence}%
                </span>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-foreground mb-2">{t?.symptoms}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {analysisData?.symptoms}
              </p>
            </div>

            <Button
              variant="default"
              onClick={() => setShowTreatments(true)}
              iconName="ArrowRight"
              iconPosition="right"
              fullWidth
            >
              {t?.treatments}
            </Button>
          </div>
        </div>
      </div>
      {/* Treatment Options */}
      {showTreatments && (
        <div className="space-y-4">
          {/* Natural Solutions */}
          <div className="bg-card rounded-lg border border-border p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Icon name="Leaf" size={20} color="var(--color-success)" />
              <h3 className="text-lg font-heading font-semibold text-foreground">
                {t?.naturalSolutions}
              </h3>
            </div>
            <div className="space-y-3">
              {analysisData?.naturalTreatments?.map((treatment, index) => (
                <div key={index} className="p-4 bg-success bg-opacity-5 rounded-lg border border-success border-opacity-20">
                  <h4 className="font-medium text-foreground mb-2">{treatment?.name}</h4>
                  <p className="text-sm text-muted-foreground mb-2">{treatment?.description}</p>
                  <div className="text-xs text-success">
                    <strong>{t?.application}:</strong> {treatment?.application}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chemical Solutions */}
          <div className="bg-card rounded-lg border border-border p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Icon name="Beaker" size={20} color="var(--color-warning)" />
              <h3 className="text-lg font-heading font-semibold text-foreground">
                {t?.chemicalSolutions}
              </h3>
            </div>
            <div className="space-y-3">
              {analysisData?.chemicalTreatments?.map((treatment, index) => (
                <div key={index} className="p-4 bg-warning bg-opacity-5 rounded-lg border border-warning border-opacity-20">
                  <h4 className="font-medium text-foreground mb-2">{treatment?.name}</h4>
                  <p className="text-sm text-muted-foreground mb-2">{treatment?.description}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="text-warning">
                      <strong>{t?.dosage}:</strong> {treatment?.dosage}
                    </div>
                    <div className="text-warning">
                      <strong>{t?.application}:</strong> {treatment?.application}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Prevention Tips */}
          <div className="bg-card rounded-lg border border-border p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Icon name="Shield" size={20} color="var(--color-primary)" />
              <h3 className="text-lg font-heading font-semibold text-foreground">
                {t?.preventionTips}
              </h3>
            </div>
            <ul className="space-y-2">
              {analysisData?.preventionTips?.map((tip, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <Icon name="CheckCircle" size={16} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Related Articles */}
          <div className="bg-card rounded-lg border border-border p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Icon name="BookOpen" size={20} color="var(--color-accent)" />
              <h3 className="text-lg font-heading font-semibold text-foreground">
                {t?.relatedArticles}
              </h3>
            </div>
            <div className="space-y-3">
              {analysisData?.relatedArticles?.map((article, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 hover:bg-muted rounded-lg transition-colors cursor-pointer">
                  <div className="w-12 h-12 bg-accent bg-opacity-10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name="FileText" size={20} color="var(--color-accent)" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-medium text-foreground">{article?.title}</h4>
                    <p className="text-xs text-muted-foreground">{article?.summary}</p>
                  </div>
                  <Icon name="ExternalLink" size={16} color="var(--color-muted-foreground)" />
                </div>
              ))}
            </div>
          </div>

          {/* Save Section */}
          <div className="bg-card rounded-lg border border-border p-6">
            <div className="space-y-4">
              <Input
                label={t?.addNotes}
                type="text"
                placeholder="Add your observations or questions..."
                value={notes}
                onChange={(e) => setNotes(e?.target?.value)}
              />
              <Button
                variant="default"
                onClick={handleSave}
                iconName="Bookmark"
                iconPosition="left"
                fullWidth
              >
                {t?.saveResult}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalysisResults;