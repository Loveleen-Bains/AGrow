import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const CameraInterface = ({ selectedCrop, onCropChange, onImageCapture, isAnalyzing }) => {
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [hasPermission, setHasPermission] = useState(null);
  const [flashEnabled, setFlashEnabled] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  const cropOptions = [
    { value: 'wheat', label: 'Wheat / ਕਣਕ' },
    { value: 'rice', label: 'Rice / ਚਾਵਲ' },
    { value: 'maize', label: 'Maize / ਮੱਕੀ' },
    { value: 'sugarcane', label: 'Sugarcane / ਗੰਨਾ' },
    { value: 'cotton', label: 'Cotton / ਕਪਾਹ' }
  ];

  const translations = {
    en: {
      selectCrop: 'Select Crop Type',
      startCamera: 'Start Camera',
      stopCamera: 'Stop Camera',
      capture: 'Capture Photo',
      uploadFromGallery: 'Upload from Gallery',
      flash: 'Flash',
      analyzing: 'Analyzing...',
      cameraPermission: 'Camera permission required',
      grantPermission: 'Grant Permission',
      noCamera: 'Camera not available on this device'
    },
    hi: {
      selectCrop: 'फसल का प्रकार चुनें',
      startCamera: 'कैमरा शुरू करें',
      stopCamera: 'कैमरा बंद करें',
      capture: 'फोटो लें',
      uploadFromGallery: 'गैलरी से अपलोड करें',
      flash: 'फ्लैश',
      analyzing: 'विश्लेषण कर रहे हैं...',
      cameraPermission: 'कैमरा अनुमति आवश्यक',
      grantPermission: 'अनुमति दें',
      noCamera: 'इस डिवाइस पर कैमरा उपलब्ध नहीं है'
    },
    pa: {
      selectCrop: 'ਫਸਲ ਦੀ ਕਿਸਮ ਚੁਣੋ',
      startCamera: 'ਕੈਮਰਾ ਸ਼ੁਰੂ ਕਰੋ',
      stopCamera: 'ਕੈਮਰਾ ਬੰਦ ਕਰੋ',
      capture: 'ਫੋਟੋ ਖਿੱਚੋ',
      uploadFromGallery: 'ਗੈਲਰੀ ਤੋਂ ਅਪਲੋਡ ਕਰੋ',
      flash: 'ਫਲੈਸ਼',
      analyzing: 'ਵਿਸ਼ਲੇਸ਼ਣ ਕਰ ਰਹੇ ਹਾਂ...',
      cameraPermission: 'ਕੈਮਰਾ ਇਜਾਜ਼ਤ ਦੀ ਲੋੜ',
      grantPermission: 'ਇਜਾਜ਼ਤ ਦਿਓ',
      noCamera: 'ਇਸ ਡਿਵਾਈਸ ਤੇ ਕੈਮਰਾ ਉਪਲਬਧ ਨਹੀਂ'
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

  const t = translations?.[currentLanguage] || translations?.en;

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices?.getUserMedia({
        video: {
          facingMode: 'environment',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });
      
      if (videoRef?.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
        setHasPermission(true);
      }
    } catch (error) {
      console.error('Camera access error:', error);
      setHasPermission(false);
    }
  };

  const stopCamera = () => {
    if (videoRef?.current && videoRef?.current?.srcObject) {
      const tracks = videoRef?.current?.srcObject?.getTracks();
      tracks?.forEach(track => track?.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  const capturePhoto = () => {
    if (videoRef?.current && canvasRef?.current) {
      const canvas = canvasRef?.current;
      const video = videoRef?.current;
      
      canvas.width = video?.videoWidth;
      canvas.height = video?.videoHeight;
      
      const ctx = canvas?.getContext('2d');
      ctx?.drawImage(video, 0, 0);
      
      canvas?.toBlob((blob) => {
        const file = new File([blob], `crop-image-${Date.now()}.jpg`, { type: 'image/jpeg' });
        onImageCapture(file);
        stopCamera();
      }, 'image/jpeg', 0.8);
    }
  };

  const handleFileUpload = (event) => {
    const file = event?.target?.files?.[0];
    if (file && file?.type?.startsWith('image/')) {
      onImageCapture(file);
    }
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  return (
    <div className="bg-card rounded-lg border border-border shadow-agricultural p-6">
      <div className="space-y-6">
        {/* Crop Selection */}
        <div>
          <Select
            label={t?.selectCrop}
            options={cropOptions}
            value={selectedCrop}
            onChange={onCropChange}
            required
          />
        </div>

        {/* Camera Interface */}
        <div className="relative">
          <div className="aspect-video bg-muted rounded-lg overflow-hidden relative">
            {isCameraActive ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <Icon name="Camera" size={64} className="mb-4" />
                <p className="text-lg font-medium mb-2">Camera Preview</p>
                <p className="text-sm text-center px-4">
                  {hasPermission === false ? t?.cameraPermission : 'Select a crop and start camera to begin'}
                </p>
              </div>
            )}
            
            {/* Camera Overlay */}
            {isCameraActive && (
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-4 border-2 border-primary rounded-lg opacity-50" />
                <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm">
                  {selectedCrop ? cropOptions?.find(c => c?.value === selectedCrop)?.label : 'No crop selected'}
                </div>
              </div>
            )}
          </div>

          {/* Camera Controls */}
          <div className="flex items-center justify-center space-x-4 mt-4">
            {!isCameraActive ? (
              <Button
                variant="default"
                onClick={startCamera}
                disabled={!selectedCrop || isAnalyzing}
                iconName="Camera"
                iconPosition="left"
              >
                {t?.startCamera || 'Start Camera'}
              </Button>
            ) : (
              <>
                <Button
                  variant="outline"
                  onClick={stopCamera}
                  iconName="X"
                  size="icon"
                />
                
                <Button
                  variant="default"
                  onClick={capturePhoto}
                  disabled={isAnalyzing}
                  iconName="Camera"
                  size="lg"
                  className="rounded-full w-16 h-16"
                />
                
                <Button
                  variant={flashEnabled ? "default" : "outline"}
                  onClick={() => setFlashEnabled(!flashEnabled)}
                  iconName="Zap"
                  size="icon"
                />
              </>
            )}
          </div>

          {/* Upload Option */}
          <div className="text-center mt-4">
            <div className="relative inline-block">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                disabled={isAnalyzing}
              />
              <Button
                variant="outline"
                iconName="Upload"
                iconPosition="left"
                disabled={isAnalyzing}
              >
                {t?.uploadFromGallery}
              </Button>
            </div>
          </div>

          {/* Permission Request */}
          {hasPermission === false && (
            <div className="mt-4 p-4 bg-warning bg-opacity-10 border border-warning rounded-lg">
              <div className="flex items-center space-x-3">
                <Icon name="AlertTriangle" size={20} color="var(--color-warning)" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-warning-foreground">
                    {t?.cameraPermission}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={startCamera}
                    className="mt-2"
                  >
                    {t?.grantPermission}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Hidden Canvas for Image Capture */}
        <canvas ref={canvasRef} className="hidden" />
      </div>
    </div>
  );
};

export default CameraInterface;