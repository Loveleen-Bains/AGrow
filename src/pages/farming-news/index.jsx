import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import BottomNavigation from '../../components/ui/BottomNavigation';
import CategoryFilter from './components/CategoryFilter';
import NewsCard from './components/NewsCard';
import SearchBar from './components/SearchBar';
import TrendingSidebar from './components/TrendingSidebar';
import LoadingSkeleton from './components/LoadingSkeleton';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const FarmingNews = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);

  // Mock data for categories
  const categories = [
    { id: 'all', name: 'All News', count: 45 },
    { id: 'government', name: 'Government Schemes', count: 12 },
    { id: 'crops', name: 'Crop Updates', count: 18 },
    { id: 'technology', name: 'Technology', count: 8 },
    { id: 'climate', name: 'Climate Alerts', count: 7 }
  ];

  // Mock data for search suggestions
  const searchSuggestions = [
    "PM Kisan Scheme",
    "Wheat price forecast",
    "Monsoon updates",
    "Organic farming techniques",
    "Crop insurance",
    "Soil health management",
    "Government subsidies",
    "Weather alerts Punjab"
  ];

  // Mock data for trending topics
  const trendingTopics = [
    { id: 1, title: "PM Kisan 15th Installment", keyword: "pm kisan", articleCount: 8 },
    { id: 2, title: "Wheat MSP 2024", keyword: "wheat msp", articleCount: 12 },
    { id: 3, title: "Monsoon Forecast", keyword: "monsoon", articleCount: 6 },
    { id: 4, title: "Organic Certification", keyword: "organic", articleCount: 4 },
    { id: 5, title: "Crop Insurance Claims", keyword: "insurance", articleCount: 9 }
  ];

  // Mock data for emergency alerts
  const emergencyAlerts = [
    {
      id: 1,
      title: "Heavy Rainfall Alert",
      description: "Expected heavy rainfall in next 48 hours",
      location: "Punjab, Haryana"
    },
    {
      id: 2,
      title: "Pest Attack Warning",
      description: "Pink bollworm detected in cotton fields",
      location: "Bathinda, Mansa"
    }
  ];

  // Mock news articles data
  const mockArticles = [
    {
      id: 1,
      title: "PM Kisan 15th Installment: ₹2000 to be Released Soon for Eligible Farmers",
      summary: `The government is preparing to release the 15th installment of PM Kisan scheme.\nEligible farmers will receive ₹2000 directly in their bank accounts.\nCheck your eligibility status on the official portal.`,
      image: "https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg",
      category: 'government',
      categoryName: 'Government Schemes',
      source: 'Ministry of Agriculture',
      publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      priority: true,
      isBookmarked: false
    },
    {
      id: 2,
      title: "Wheat Prices Expected to Rise by 15% Due to Export Demand",
      summary: `International demand for Indian wheat is driving prices higher.\nFarmers advised to hold stock for better returns.\nExport opportunities opening in Middle East markets.`,
      image: "https://images.pexels.com/photos/326082/pexels-photo-326082.jpeg",
      category: 'crops',
      categoryName: 'Crop Updates',
      source: 'Agricultural Market Intelligence',
      publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
      priority: false,
      isBookmarked: true
    },
    {
      id: 3,
      title: "New AI-Powered Drone Technology for Precision Farming Launched",
      summary: `Revolutionary drone technology now available for Indian farmers.\nReal-time crop monitoring and pest detection capabilities.\nGovernment subsidy available for purchase.`,
      image: "https://images.pexels.com/photos/442587/pexels-photo-442587.jpeg",
      category: 'technology',
      categoryName: 'Technology',
      source: 'AgTech India',
      publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
      priority: false,
      isBookmarked: false
    },
    {
      id: 4,
      title: "Heavy Rainfall Warning: Farmers Advised to Protect Standing Crops",
      summary: `Meteorological department issues heavy rainfall warning for next 72 hours.\nFarmers should take immediate protective measures.\nEmergency helpline numbers activated for assistance.`,
      image: "https://images.pexels.com/photos/1463917/pexels-photo-1463917.jpeg",
      category: 'climate',
      categoryName: 'Climate Alerts',
      source: 'Weather Department',
      publishedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
      priority: true,
      isBookmarked: false
    },
    {
      id: 5,
      title: "Organic Farming Certification Made Easier with New Digital Process",
      summary: `Government launches digital platform for organic certification.\nReduced paperwork and faster approval process.\nOnline training modules available for farmers.`,
      image: "https://images.pexels.com/photos/1459505/pexels-photo-1459505.jpeg",
      category: 'government',
      categoryName: 'Government Schemes',
      source: 'Organic Certification Board',
      publishedAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
      priority: false,
      isBookmarked: false
    },
    {
      id: 6,
      title: "Cotton Farmers Report 25% Increase in Yield Using New Hybrid Seeds",
      summary: `New hybrid cotton varieties showing promising results.\nIncreased resistance to pests and diseases.\nSeed availability ensured for next season.`,
      image: "https://images.pexels.com/photos/1595108/pexels-photo-1595108.jpeg",
      category: 'crops',
      categoryName: 'Crop Updates',
      source: 'Cotton Research Institute',
      publishedAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
      priority: false,
      isBookmarked: false
    }
  ];

  useEffect(() => {
    // Load saved language preference
    const savedLanguage = localStorage.getItem('agrow-language') || 'en';
    setCurrentLanguage(savedLanguage);

    // Listen for language changes
    const handleLanguageChange = (event) => {
      setCurrentLanguage(event?.detail);
    };

    window.addEventListener('languageChange', handleLanguageChange);

    // Simulate loading articles
    setTimeout(() => {
      setArticles(mockArticles);
      setLoading(false);
    }, 1500);

    return () => {
      window.removeEventListener('languageChange', handleLanguageChange);
    };
  }, []);

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      if (categoryId === 'all') {
        setArticles(mockArticles);
      } else {
        setArticles(mockArticles?.filter(article => article?.category === categoryId));
      }
      setLoading(false);
    }, 800);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setLoading(true);

    setTimeout(() => {
      if (!query?.trim()) {
        setArticles(mockArticles);
      } else {
        const filtered = mockArticles?.filter(article =>
          article?.title?.toLowerCase()?.includes(query?.toLowerCase()) ||
          article?.summary?.toLowerCase()?.includes(query?.toLowerCase())
        );
        setArticles(filtered);
      }
      setLoading(false);
    }, 600);
  };

  const handleBookmark = (articleId, isBookmarked) => {
    setArticles(prev => prev?.map(article =>
      article?.id === articleId ? { ...article, isBookmarked } : article
    ));
  };

  const handleShare = (article) => {
    if (navigator.share) {
      navigator.share({
        title: article?.title,
        text: article?.summary,
        url: window.location?.href
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard?.writeText(`${article?.title}\n${window.location?.href}`);
    }
  };

  const handleTopicClick = (keyword) => {
    handleSearch(keyword);
  };

  const loadMoreArticles = () => {
    setLoading(true);
    // Simulate loading more articles
    setTimeout(() => {
      setArticles(prev => [...prev, ...mockArticles?.slice(0, 3)]);
      setLoading(false);
      setHasMore(false); // For demo purposes
    }, 1000);
  };

  const featuredArticles = articles?.filter(article => article?.priority);
  const regularArticles = articles?.filter(article => !article?.priority);

  return (
    <>
      <Helmet>
        <title>Farming News - AGrow Plus</title>
        <meta name="description" content="Stay updated with latest farming news, government schemes, crop updates, and agricultural technology developments." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-20 pb-20 px-4 max-w-7xl mx-auto">
          <div className="flex gap-6">
            {/* Main Content */}
            <div className="flex-1">
              {/* Search Bar */}
              <SearchBar 
                onSearch={handleSearch}
                suggestions={searchSuggestions}
              />

              {/* Category Filter */}
              <CategoryFilter
                categories={categories}
                activeCategory={activeCategory}
                onCategoryChange={handleCategoryChange}
              />

              {/* Results Info */}
              {searchQuery && (
                <div className="mb-4 p-3 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <Icon name="Search" size={16} className="inline mr-2" />
                    Showing results for "{searchQuery}" • {articles?.length} articles found
                  </p>
                </div>
              )}

              {loading ? (
                <LoadingSkeleton count={6} />
              ) : (
                <div className="space-y-6">
                  {/* Featured Articles */}
                  {featuredArticles?.length > 0 && (
                    <div className="space-y-6">
                      <div className="flex items-center space-x-2 mb-4">
                        <Icon name="Star" size={20} className="text-accent" />
                        <h2 className="text-lg font-heading font-semibold text-foreground">
                          Featured Stories
                        </h2>
                      </div>
                      {featuredArticles?.map((article) => (
                        <NewsCard
                          key={article?.id}
                          article={article}
                          onBookmark={handleBookmark}
                          onShare={handleShare}
                          isFeatured={true}
                        />
                      ))}
                    </div>
                  )}

                  {/* Regular Articles */}
                  {regularArticles?.length > 0 && (
                    <div className="space-y-4">
                      {featuredArticles?.length > 0 && (
                        <div className="flex items-center space-x-2 mb-4">
                          <Icon name="Newspaper" size={20} className="text-primary" />
                          <h2 className="text-lg font-heading font-semibold text-foreground">
                            Latest News
                          </h2>
                        </div>
                      )}
                      {regularArticles?.map((article) => (
                        <NewsCard
                          key={article?.id}
                          article={article}
                          onBookmark={handleBookmark}
                          onShare={handleShare}
                          isFeatured={false}
                        />
                      ))}
                    </div>
                  )}

                  {/* No Results */}
                  {articles?.length === 0 && !loading && (
                    <div className="text-center py-12">
                      <Icon name="FileX" size={48} className="text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                        No articles found
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        Try adjusting your search terms or category filter
                      </p>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setSearchQuery('');
                          setActiveCategory('all');
                          handleSearch('');
                        }}
                      >
                        Clear Filters
                      </Button>
                    </div>
                  )}

                  {/* Load More Button */}
                  {articles?.length > 0 && hasMore && !loading && (
                    <div className="text-center pt-6">
                      <Button
                        variant="outline"
                        onClick={loadMoreArticles}
                        className="px-8"
                      >
                        Load More Articles
                        <Icon name="ChevronDown" size={16} className="ml-2" />
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Trending Sidebar */}
            <TrendingSidebar
              trendingTopics={trendingTopics}
              emergencyAlerts={emergencyAlerts}
              onTopicClick={handleTopicClick}
            />
          </div>
        </main>

        <BottomNavigation />
      </div>
    </>
  );
};

export default FarmingNews;