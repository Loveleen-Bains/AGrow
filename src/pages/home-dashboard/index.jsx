import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import BottomNavigation from '../../components/ui/BottomNavigation';
import WeatherCard from './components/WeatherCard';
import QuickActionCard from './components/QuickActionCard';
import MarketRateWidget from './components/MarketRateWidget';
import ActivityFeed from './components/ActivityFeed';
import AlertsCard from './components/AlertsCard';
import FarmingTipsCard from './components/FarmingTipsCard';
import Icon from '../../components/AppIcon';

const HomeDashboard = () => {
  const navigate = useNavigate();
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [farmerName, setFarmerName] = useState('Rajinder Singh');

  // Mock data for weather
  const weatherData = {
    temperature: 28,
    condition: 'Partly Cloudy',
    humidity: 65,
    windSpeed: 12,
    uvIndex: 6,
    icon: 'CloudSun'
  };

  // Mock data for quick actions
  const quickActions = [
    {
      id: 1,
      title: 'Disease Detection',
      description: 'Scan crops for diseases and get instant AI-powered diagnosis',
      icon: 'Search',
      iconColor: '#3B82F6',
      bgColor: 'bg-blue-100',
      buttonText: 'Start Scan',
      path: '/disease-detection',
      badge: null
    },
    {
      id: 2,
      title: 'Market Rates',
      description: 'Check live mandi prices for your crops across Punjab',
      icon: 'TrendingUp',
      iconColor: '#10B981',
      bgColor: 'bg-green-100',
      buttonText: 'View Rates',
      path: '/market-rates',
      badge: 'Live'
    },
    {
      id: 3,
      title: 'Carbon Credits',
      description: 'Calculate carbon credits from your trees and find buyers',
      icon: 'Leaf',
      iconColor: '#059669',
      bgColor: 'bg-emerald-100',
      buttonText: 'Calculate',
      path: '/carbon-credit-calculator',
      badge: null
    },
    {
      id: 4,
      title: 'Disaster Alerts',
      description: 'Get weather warnings and disaster management tips',
      icon: 'AlertTriangle',
      iconColor: '#F59E0B',
      bgColor: 'bg-yellow-100',
      buttonText: 'View Alerts',
      path: '/disaster-management',
      badge: '2'
    }
  ];

  // Mock data for market rates
  const marketRates = [
    {
      id: 1,
      crop: 'Wheat',
      mandi: 'Ludhiana',
      price: 2150,
      trend: 'up',
      change: 2.5
    },
    {
      id: 2,
      crop: 'Rice',
      mandi: 'Amritsar',
      price: 1980,
      trend: 'down',
      change: 1.2
    },
    {
      id: 3,
      crop: 'Maize',
      mandi: 'Jalandhar',
      price: 1750,
      trend: 'up',
      change: 3.1
    },
    {
      id: 4,
      crop: 'Cotton',
      mandi: 'Bathinda',
      price: 5200,
      trend: 'up',
      change: 1.8
    }
  ];

  // Mock data for recent activities
  const recentActivities = [
    {
      id: 1,
      type: 'disease-detection',
      title: 'Wheat Leaf Rust Detected',
      description: 'Scan completed for Field A - Treatment recommended',
      timestamp: '2 hours ago',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400',
      isBookmarked: true,
      path: '/disease-detection'
    },
    {
      id: 2,
      type: 'news',
      title: 'New Government Subsidy Scheme',
      description: 'PM-KISAN scheme benefits increased for small farmers',
      timestamp: '4 hours ago',
      image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=400',
      isBookmarked: false,
      path: '/farming-news'
    },
    {
      id: 3,
      type: 'market',
      title: 'Wheat Prices Rise in Punjab',
      description: 'Average increase of 3% across major mandis',
      timestamp: '6 hours ago',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400',
      isBookmarked: true,
      path: '/market-rates'
    },
    {
      id: 4,
      type: 'carbon-credit',
      title: 'Carbon Credit Calculation',
      description: 'Eucalyptus plantation - 150 trees calculated',
      timestamp: '1 day ago',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400',
      isBookmarked: false,
      path: '/carbon-credit-calculator'
    }
  ];

  // Mock data for alerts
  const farmAlerts = [
    {
      id: 1,
      type: 'weather',
      severity: 'high',
      title: 'Heavy Rain Alert',
      message: 'Heavy rainfall expected in next 24 hours. Protect your crops and ensure proper drainage.',
      timestamp: '30 min ago',
      actionRequired: true
    },
    {
      id: 2,
      type: 'disease',
      severity: 'medium',
      title: 'Pest Activity Detected',
      message: 'Increased aphid activity reported in nearby farms. Monitor your crops closely.',
      timestamp: '2 hours ago',
      actionRequired: true
    },
    {
      id: 3,
      type: 'government',
      severity: 'low',
      title: 'Subsidy Application Deadline',
      message: 'Last date to apply for fertilizer subsidy is approaching - 15 days remaining.',
      timestamp: '1 day ago',
      actionRequired: false
    }
  ];

  // Mock data for farming tips
  const farmingTips = [
    {
      id: 1,
      title: 'Optimal Irrigation Timing',
      description: 'Water your crops early morning or late evening to reduce water loss through evaporation.',
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400',
      readTime: 3,
      rating: 4.8
    },
    {
      id: 2,
      title: 'Natural Pest Control',
      description: 'Use neem oil spray as an effective organic solution against common crop pests.',
      image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400',
      readTime: 5,
      rating: 4.6
    },
    {
      id: 3,
      title: 'Soil Health Management',
      description: 'Regular soil testing helps maintain optimal pH levels and nutrient balance.',
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400',
      readTime: 4,
      rating: 4.9
    }
  ];

  useEffect(() => {
    const savedLanguage = localStorage.getItem('agrow-language');
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage);
    }

    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail);
    };

    window.addEventListener('languageChange', handleLanguageChange);
    return () => window.removeEventListener('languageChange', handleLanguageChange);
  }, []);

  const getGreeting = () => {
    const hour = new Date()?.getHours();
    const greetings = {
      en: hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening',
      hi: hour < 12 ? 'सुप्रभात' : hour < 17 ? 'नमस्कार' : 'शुभ संध्या',
      pa: hour < 12 ? 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ' : hour < 17 ? 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ' : 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ'
    };
    return greetings?.[currentLanguage] || greetings?.en;
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 pb-20 px-4 max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <Icon name="User" size={24} color="white" />
            </div>
            <div>
              <h1 className="text-xl font-heading font-semibold text-foreground">
                {getGreeting()}, {farmerName}!
              </h1>
              <p className="font-body text-sm text-muted-foreground">
                Welcome back to your farming dashboard
              </p>
            </div>
          </div>
          
          {/* Weather Card */}
          <WeatherCard weather={weatherData} location="Ludhiana, Punjab" />
        </div>

        {/* Quick Actions Grid */}
        <div className="mb-8">
          <h2 className="text-lg font-heading font-semibold text-foreground mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions?.map((action) => (
              <QuickActionCard key={action?.id} action={action} />
            ))}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Activity Feed */}
          <div className="lg:col-span-2 space-y-6">
            <ActivityFeed activities={recentActivities} />
            <AlertsCard alerts={farmAlerts} />
          </div>

          {/* Right Column - Widgets */}
          <div className="space-y-6">
            <MarketRateWidget rates={marketRates} />
            <FarmingTipsCard tips={farmingTips} />
          </div>
        </div>

        {/* Mobile-only sections */}
        <div className="lg:hidden mt-6 space-y-6">
          {/* Additional mobile-specific content can go here */}
        </div>
      </main>
      <BottomNavigation />
    </div>
  );
};

export default HomeDashboard;
