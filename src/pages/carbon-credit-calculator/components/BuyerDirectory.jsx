import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const BuyerDirectory = ({ language }) => {
  const [bookmarkedBuyers, setBookmarkedBuyers] = useState(new Set());
  const [selectedCategory, setSelectedCategory] = useState('all');

  const getText = (key) => {
    const texts = {
      verifiedBuyers: {
        en: 'Verified Carbon Credit Buyers',
        hi: 'सत्यापित कार्बन क्रेडिट खरीदार',
        pa: 'ਪ੍ਰਮਾਣਿਤ ਕਾਰਬਨ ਕ੍ਰੈਡਿਟ ਖਰੀਦਦਾਰ'
      },
      allCategories: {
        en: 'All Categories',
        hi: 'सभी श्रेणियां',
        pa: 'ਸਾਰੀਆਂ ਸ਼੍ਰੇਣੀਆਂ'
      },
      corporates: {
        en: 'Corporates',
        hi: 'कॉर्पोरेट',
        pa: 'ਕਾਰਪੋਰੇਟ'
      },
      traders: {
        en: 'Traders',
        hi: 'व्यापारी',
        pa: 'ਵਪਾਰੀ'
      },
      government: {
        en: 'Government',
        hi: 'सरकारी',
        pa: 'ਸਰਕਾਰੀ'
      },
      contactNow: {
        en: 'Contact Now',
        hi: 'अभी संपर्क करें',
        pa: 'ਹੁਣੇ ਸੰਪਰਕ ਕਰੋ'
      },
      viewProfile: {
        en: 'View Profile',
        hi: 'प्रोफ़ाइल देखें',
        pa: 'ਪ੍ਰੋਫਾਈਲ ਦੇਖੋ'
      },
      rating: {
        en: 'Rating',
        hi: 'रेटिंग',
        pa: 'ਰੇਟਿੰਗ'
      },
      reviews: {
        en: 'reviews',
        hi: 'समीक्षाएं',
        pa: 'ਸਮੀਖਿਆਵਾਂ'
      },
      priceRange: {
        en: 'Price Range',
        hi: 'मूल्य सीमा',
        pa: 'ਕੀਮਤ ਰੇਂਜ'
      },
      perTonne: {
        en: 'per tonne',
        hi: 'प्रति टन',
        pa: 'ਪ੍ਰਤੀ ਟਨ'
      },
      minimumQuantity: {
        en: 'Min. Quantity',
        hi: 'न्यूनतम मात्रा',
        pa: 'ਘੱਟੋ-ਘੱਟ ਮਾਤਰਾ'
      },
      tonnes: {
        en: 'tonnes',
        hi: 'टन',
        pa: 'ਟਨ'
      },
      verified: {
        en: 'Verified',
        hi: 'सत्यापित',
        pa: 'ਪ੍ਰਮਾਣਿਤ'
      },
      topRated: {
        en: 'Top Rated',
        hi: 'शीर्ष रेटेड',
        pa: 'ਟਾਪ ਰੇਟੇਡ'
      }
    };
    return texts?.[key]?.[language] || texts?.[key]?.en || '';
  };

  const buyers = [
    {
      id: 1,
      name: 'Green Future Corp',
      category: 'corporate',
      logo: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=100',
      rating: 4.8,
      reviewCount: 156,
      priceRange: { min: 2800, max: 3200 },
      minQuantity: 10,
      location: language === 'hi' ? 'मुंबई, महाराष्ट्र' : language === 'pa' ? 'ਮੁੰਬਈ, ਮਹਾਰਾਸ਼ਟਰ' : 'Mumbai, Maharashtra',
      phone: '+91 98765 43210',
      email: 'carbon@greenfuture.com',
      website: 'www.greenfuture.com',
      verified: true,
      topRated: true,
      description: language === 'hi' ? 'भारत की अग्रणी कार्बन क्रेडिट खरीदार कंपनी। तुरंत भुगतान और पारदर्शी प्रक्रिया।' :
        language === 'pa'? 'ਭਾਰਤ ਦੀ ਮੋਹਰੀ ਕਾਰਬਨ ਕ੍ਰੈਡਿਟ ਖਰੀਦਦਾਰ ਕੰਪਨੀ। ਤੁਰੰਤ ਭੁਗਤਾਨ ਅਤੇ ਪਾਰਦਰਸ਼ੀ ਪ੍ਰਕਿਰਿਆ।': 'Leading carbon credit buyer in India. Instant payments and transparent process.'
    },
    {
      id: 2,
      name: 'EcoTrade Solutions',
      category: 'trader',
      logo: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=100',
      rating: 4.6,
      reviewCount: 89,
      priceRange: { min: 2600, max: 3000 },
      minQuantity: 5,
      location: language === 'hi' ? 'दिल्ली, भारत' : language === 'pa' ? 'ਦਿੱਲੀ, ਭਾਰਤ' : 'Delhi, India',
      phone: '+91 87654 32109',
      email: 'buy@ecotrade.in',
      website: 'www.ecotrade.in',
      verified: true,
      topRated: false,
      description: language === 'hi' ? 'कार्बन क्रेडिट व्यापार में 10+ वर्षों का अनुभव। किसानों के लिए विशेष दरें।' :
        language === 'pa'? 'ਕਾਰਬਨ ਕ੍ਰੈਡਿਟ ਵਪਾਰ ਵਿੱਚ 10+ ਸਾਲਾਂ ਦਾ ਤਜਰਬਾ। ਕਿਸਾਨਾਂ ਲਈ ਵਿਸ਼ੇਸ਼ ਦਰਾਂ।': '10+ years experience in carbon credit trading. Special rates for farmers.'
    },
    {
      id: 3,
      name: 'Carbon Connect India',
      category: 'corporate',
      logo: 'https://images.pexels.com/photos/1108117/pexels-photo-1108117.jpeg?auto=compress&cs=tinysrgb&w=100',
      rating: 4.9,
      reviewCount: 234,
      priceRange: { min: 3000, max: 3500 },
      minQuantity: 20,
      location: language === 'hi' ? 'बेंगलुरु, कर्नाटक' : language === 'pa' ? 'ਬੈਂਗਲੁਰੂ, ਕਰਨਾਟਕ' : 'Bangalore, Karnataka',
      phone: '+91 76543 21098',
      email: 'purchase@carbonconnect.in',
      website: 'www.carbonconnect.in',
      verified: true,
      topRated: true,
      description: language === 'hi' ? 'प्रीमियम कार्बन क्रेडिट खरीदार। उच्चतम दरें और तत्काल सत्यापन।' :
        language === 'pa'? 'ਪ੍ਰੀਮੀਅਮ ਕਾਰਬਨ ਕ੍ਰੈਡਿਟ ਖਰੀਦਦਾਰ। ਸਭ ਤੋਂ ਉੱਚੀਆਂ ਦਰਾਂ ਅਤੇ ਤੁਰੰਤ ਪ੍ਰਮਾਣਿਕਤਾ।': 'Premium carbon credit buyer. Highest rates and instant verification.'
    },
    {
      id: 4,
      name: 'Punjab Carbon Board',
      category: 'government',
      logo: 'https://images.pexels.com/photos/1108102/pexels-photo-1108102.jpeg?auto=compress&cs=tinysrgb&w=100',
      rating: 4.5,
      reviewCount: 67,
      priceRange: { min: 2500, max: 2800 },
      minQuantity: 1,
      location: language === 'hi' ? 'चंडीगढ़, पंजाब' : language === 'pa' ? 'ਚੰਡੀਗੜ੍ਹ, ਪੰਜਾਬ' : 'Chandigarh, Punjab',
      phone: '+91 65432 10987',
      email: 'carbon@punjabgov.in',
      website: 'www.punjabcarbon.gov.in',
      verified: true,
      topRated: false,
      description: language === 'hi' ? 'पंजाब सरकार की आधिकारिक कार्बन क्रेडिट योजना। सभी किसानों के लिए खुली।' :
        language === 'pa'? 'ਪੰਜਾਬ ਸਰਕਾਰ ਦੀ ਅਧਿਕਾਰਿਕ ਕਾਰਬਨ ਕ੍ਰੈਡਿਟ ਯੋਜਨਾ। ਸਾਰੇ ਕਿਸਾਨਾਂ ਲਈ ਖੁੱਲੀ।': 'Official Punjab Government carbon credit scheme. Open to all farmers.'
    }
  ];

  const categories = [
    { id: 'all', label: getText('allCategories') },
    { id: 'corporate', label: getText('corporates') },
    { id: 'trader', label: getText('traders') },
    { id: 'government', label: getText('government') }
  ];

  const filteredBuyers = selectedCategory === 'all' 
    ? buyers 
    : buyers?.filter(buyer => buyer?.category === selectedCategory);

  const toggleBookmark = (buyerId) => {
    const newBookmarks = new Set(bookmarkedBuyers);
    if (newBookmarks?.has(buyerId)) {
      newBookmarks?.delete(buyerId);
    } else {
      newBookmarks?.add(buyerId);
    }
    setBookmarkedBuyers(newBookmarks);
  };

  const handleContact = (buyer, method) => {
    if (method === 'phone') {
      window.open(`tel:${buyer?.phone}`);
    } else if (method === 'email') {
      window.open(`mailto:${buyer?.email}`);
    } else if (method === 'website') {
      window.open(`https://${buyer?.website}`, '_blank');
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-agricultural-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-heading font-semibold text-foreground flex items-center">
          <Icon name="Users" size={20} className="mr-2 text-primary" />
          {getText('verifiedBuyers')}
        </h3>
        
        <div className="flex items-center space-x-2">
          <Icon name="Shield" size={16} className="text-success" />
          <span className="text-sm text-success font-medium">{getText('verified')}</span>
        </div>
      </div>
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories?.map((category) => (
          <button
            key={category?.id}
            onClick={() => setSelectedCategory(category?.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedCategory === category?.id
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {category?.label}
          </button>
        ))}
      </div>
      {/* Buyers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredBuyers?.map((buyer) => (
          <div
            key={buyer?.id}
            className="bg-muted/30 rounded-lg border border-border p-4 hover:shadow-agricultural-md transition-shadow"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-lg overflow-hidden bg-card">
                  <Image
                    src={buyer?.logo}
                    alt={buyer?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-foreground flex items-center">
                    {buyer?.name}
                    {buyer?.verified && (
                      <Icon name="BadgeCheck" size={16} className="ml-1 text-success" />
                    )}
                    {buyer?.topRated && (
                      <Icon name="Star" size={16} className="ml-1 text-warning fill-current" />
                    )}
                  </h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <div className="flex items-center">
                      <Icon name="Star" size={14} className="text-warning fill-current" />
                      <span className="text-sm font-medium ml-1">{buyer?.rating}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      ({buyer?.reviewCount} {getText('reviews')})
                    </span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => toggleBookmark(buyer?.id)}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <Icon 
                  name="Bookmark" 
                  size={16} 
                  className={bookmarkedBuyers?.has(buyer?.id) ? 'text-primary fill-current' : 'text-muted-foreground'}
                />
              </button>
            </div>

            {/* Description */}
            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
              {buyer?.description}
            </p>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <div className="text-xs text-muted-foreground mb-1">{getText('priceRange')}</div>
                <div className="font-semibold text-success">
                  ₹{buyer?.priceRange?.min?.toLocaleString('en-IN')} - ₹{buyer?.priceRange?.max?.toLocaleString('en-IN')}
                </div>
                <div className="text-xs text-muted-foreground">{getText('perTonne')}</div>
              </div>
              
              <div>
                <div className="text-xs text-muted-foreground mb-1">{getText('minimumQuantity')}</div>
                <div className="font-semibold text-foreground">
                  {buyer?.minQuantity} {getText('tonnes')}
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center text-sm text-muted-foreground mb-4">
              <Icon name="MapPin" size={14} className="mr-1" />
              {buyer?.location}
            </div>

            {/* Contact Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleContact(buyer, 'phone')}
                  className="p-2 bg-success/10 text-success rounded-lg hover:bg-success/20 transition-colors"
                  title={buyer?.phone}
                >
                  <Icon name="Phone" size={16} />
                </button>
                
                <button
                  onClick={() => handleContact(buyer, 'email')}
                  className="p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors"
                  title={buyer?.email}
                >
                  <Icon name="Mail" size={16} />
                </button>
                
                <button
                  onClick={() => handleContact(buyer, 'website')}
                  className="p-2 bg-accent/10 text-accent rounded-lg hover:bg-accent/20 transition-colors"
                  title={buyer?.website}
                >
                  <Icon name="Globe" size={16} />
                </button>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  {getText('viewProfile')}
                </Button>
                <Button variant="default" size="sm">
                  {getText('contactNow')}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BuyerDirectory;
