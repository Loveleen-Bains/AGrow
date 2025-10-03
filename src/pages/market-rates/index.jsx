import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import BottomNavigation from '../../components/ui/BottomNavigation';
import FilterControls from './components/FilterControls';
import MarketSummaryCards from './components/MarketSummaryCards';
import PriceChart from './components/PriceChart';
import MarketDataTable from './components/MarketDataTable';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const MarketRates = () => {
  const [filters, setFilters] = useState({
    district: 'all',
    crop: 'all',
    period: '7d'
  });
  
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [lastUpdated, setLastUpdated] = useState('2 minutes ago');
  const [isLoading, setIsLoading] = useState(false);

  // Mock market data
  const marketData = [
    {
      mandi: 'Ludhiana Grain Market',
      district: 'Ludhiana',
      crop: 'Wheat',
      variety: 'HD-2967',
      currentRate: 2150,
      previousRate: 2100,
      change: 2.4,
      volume: 450,
      isBookmarked: false
    },
    {
      mandi: 'Amritsar Mandi',
      district: 'Amritsar',
      crop: 'Rice',
      variety: 'Basmati 1121',
      currentRate: 4200,
      previousRate: 4350,
      change: -3.4,
      volume: 320,
      isBookmarked: true
    },
    {
      mandi: 'Bathinda Agricultural Market',
      district: 'Bathinda',
      crop: 'Cotton',
      variety: 'Bt Cotton',
      currentRate: 5800,
      previousRate: 5750,
      change: 0.9,
      volume: 280,
      isBookmarked: false
    },
    {
      mandi: 'Patiala Grain Market',
      district: 'Patiala',
      crop: 'Maize',
      variety: 'Hybrid',
      currentRate: 1850,
      previousRate: 1900,
      change: -2.6,
      volume: 380,
      isBookmarked: false
    },
    {
      mandi: 'Jalandhar Mandi',
      district: 'Jalandhar',
      crop: 'Sugarcane',
      variety: 'Co-0238',
      currentRate: 350,
      previousRate: 340,
      change: 2.9,
      volume: 520,
      isBookmarked: true
    },
    {
      mandi: 'Mohali Agricultural Market',
      district: 'Mohali',
      crop: 'Mustard',
      variety: 'RH-30',
      currentRate: 4800,
      previousRate: 4750,
      change: 1.1,
      volume: 180,
      isBookmarked: false
    },
    {
      mandi: 'Gurdaspur Grain Market',
      district: 'Gurdaspur',
      crop: 'Potato',
      variety: 'Kufri Jyoti',
      currentRate: 1200,
      previousRate: 1150,
      change: 4.3,
      volume: 420,
      isBookmarked: false
    },
    {
      mandi: 'Hoshiarpur Mandi',
      district: 'Hoshiarpur',
      crop: 'Onion',
      variety: 'Red Onion',
      currentRate: 2800,
      previousRate: 3000,
      change: -6.7,
      volume: 290,
      isBookmarked: false
    },
    {
      mandi: 'Kapurthala Agricultural Market',
      district: 'Kapurthala',
      crop: 'Tomato',
      variety: 'Hybrid',
      currentRate: 3200,
      previousRate: 3100,
      change: 3.2,
      volume: 350,
      isBookmarked: true
    },
    {
      mandi: 'Sangrur Grain Market',
      district: 'Sangrur',
      crop: 'Wheat',
      variety: 'PBW-725',
      currentRate: 2180,
      previousRate: 2120,
      change: 2.8,
      volume: 480,
      isBookmarked: false
    }
  ];

  // Mock summary data
  const summaryData = {
    highest: {
      rate: 5800,
      crop: 'Cotton',
      mandi: 'Bathinda',
      change: 0.9
    },
    lowest: {
      rate: 350,
      crop: 'Sugarcane',
      mandi: 'Jalandhar',
      change: 2.9
    },
    average: {
      rate: 2850,
      mandis: 45,
      change: 1.2
    },
    volume: {
      total: 3680,
      transactions: 156,
      change: 8.5
    }
  };

  // Mock chart data
  const chartData = [
    { date: '25 Sep', price: 2100, avgPrice: 2050 },
    { date: '26 Sep', price: 2120, avgPrice: 2080 },
    { date: '27 Sep', price: 2080, avgPrice: 2090 },
    { date: '28 Sep', price: 2140, avgPrice: 2100 },
    { date: '29 Sep', price: 2150, avgPrice: 2110 },
    { date: '30 Sep', price: 2150, avgPrice: 2120 }
  ];

  useEffect(() => {
    const savedLanguage = localStorage.getItem('agrow-language') || 'en';
    setCurrentLanguage(savedLanguage);

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail);
    };

    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    // In real app, this would trigger API call
  };

  const handleRefresh = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLastUpdated('Just now');
      setIsLoading(false);
    }, 1000);
  };

  const handleBookmark = (item) => {
    // In real app, this would save to user preferences
    console.log('Bookmarked:', item);
  };

  const handleExport = () => {
    // In real app, this would generate CSV/Excel file
    console.log('Exporting market data...');
  };

  const getPageContent = () => {
    switch (currentLanguage) {
      case 'hi':
        return {
          title: 'बाजार दरें',
          subtitle: 'वास्तविक समय मंडी मूल्य और रुझान'
        };
      case 'pa':
        return {
          title: 'ਮਾਰਕੀਟ ਰੇਟ',
          subtitle: 'ਰੀਅਲ-ਟਾਈਮ ਮੰਡੀ ਕੀਮਤਾਂ ਅਤੇ ਰੁਝਾਨ'
        };
      default:
        return {
          title: 'Market Rates',
          subtitle: 'Real-time mandi prices and trends'
        };
    }
  };

  const content = getPageContent();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 pb-20 px-4 max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-6">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Icon name="TrendingUp" size={24} color="var(--color-primary)" />
            </div>
            <div>
              <h1 className="text-2xl font-heading font-bold text-foreground">
                {content?.title}
              </h1>
              <p className="text-muted-foreground">
                {content?.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="mb-6">
          <FilterControls
            filters={filters}
            onFiltersChange={handleFiltersChange}
            onRefresh={handleRefresh}
            lastUpdated={lastUpdated}
          />
        </div>

        {/* Market Summary Cards */}
        <div className="mb-6">
          <MarketSummaryCards summaryData={summaryData} />
        </div>

        {/* Price Chart */}
        <div className="mb-6">
          <PriceChart
            chartData={chartData}
            selectedCrop={filters?.crop}
          />
        </div>

        {/* Market Data Table */}
        <div className="mb-6">
          <MarketDataTable
            marketData={marketData}
            onBookmark={handleBookmark}
            onExport={handleExport}
          />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-card border border-border rounded-lg p-4 shadow-agricultural-sm">
            <div className="flex items-center space-x-3 mb-3">
              <div className="p-2 bg-accent/10 rounded-lg">
                <Icon name="Bell" size={20} color="var(--color-accent)" />
              </div>
              <h3 className="font-heading font-medium text-foreground">
                Price Alerts
              </h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Get notified when prices reach your target levels
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Set Alert
            </Button>
          </div>

          <div className="bg-card border border-border rounded-lg p-4 shadow-agricultural-sm">
            <div className="flex items-center space-x-3 mb-3">
              <div className="p-2 bg-success/10 rounded-lg">
                <Icon name="Bookmark" size={20} color="var(--color-success)" />
              </div>
              <h3 className="font-heading font-medium text-foreground">
                Saved Markets
              </h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Quick access to your frequently checked mandis
            </p>
            <Button variant="outline" size="sm" className="w-full">
              View Saved
            </Button>
          </div>

          <div className="bg-card border border-border rounded-lg p-4 shadow-agricultural-sm sm:col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-3 mb-3">
              <div className="p-2 bg-secondary/10 rounded-lg">
                <Icon name="Calculator" size={20} color="var(--color-secondary)" />
              </div>
              <h3 className="font-heading font-medium text-foreground">
                Profit Calculator
              </h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Calculate potential profits based on current rates
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Calculate
            </Button>
          </div>
        </div>
      </main>
      <BottomNavigation />
    </div>
  );
};

export default MarketRates;