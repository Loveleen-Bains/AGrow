import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NewsCard = ({ article, onBookmark, onShare, isFeatured = false }) => {
  const [isBookmarked, setIsBookmarked] = useState(article?.isBookmarked || false);

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    onBookmark(article?.id, !isBookmarked);
  };

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const cardClasses = isFeatured 
    ? "bg-card border border-border rounded-lg shadow-agricultural-md overflow-hidden mb-6"
    : "bg-card border border-border rounded-lg shadow-agricultural-sm overflow-hidden";

  const imageHeight = isFeatured ? "h-48" : "h-32";

  return (
    <div className={cardClasses}>
      {/* Image Section */}
      <div className={`relative ${imageHeight} overflow-hidden`}>
        <Image
          src={article?.image}
          alt={article?.title}
          className="w-full h-full object-cover"
        />
        {article?.priority && (
          <div className="absolute top-3 left-3 bg-error text-error-foreground px-2 py-1 rounded-full text-xs font-medium">
            <Icon name="AlertTriangle" size={12} className="inline mr-1" />
            Urgent
          </div>
        )}
        <div className="absolute top-3 right-3 flex space-x-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleBookmark}
            className="bg-black bg-opacity-50 text-white hover:bg-opacity-70"
          >
            <Icon 
              name={isBookmarked ? "Bookmark" : "BookmarkPlus"} 
              size={16}
              color={isBookmarked ? "#FF6B35" : "white"}
            />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onShare(article)}
            className="bg-black bg-opacity-50 text-white hover:bg-opacity-70"
          >
            <Icon name="Share2" size={16} />
          </Button>
        </div>
      </div>
      {/* Content Section */}
      <div className="p-4">
        {/* Category and Date */}
        <div className="flex items-center justify-between mb-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            article?.category === 'government' ? 'bg-success text-success-foreground' :
            article?.category === 'technology' ? 'bg-accent text-accent-foreground' :
            article?.category === 'climate' ? 'bg-warning text-warning-foreground' :
            'bg-primary text-primary-foreground'
          }`}>
            {article?.categoryName}
          </span>
          <span className="text-xs text-muted-foreground">
            {formatDate(article?.publishedAt)}
          </span>
        </div>

        {/* Title */}
        <h3 className={`font-heading font-semibold text-foreground mb-2 line-clamp-2 ${
          isFeatured ? 'text-lg' : 'text-base'
        }`}>
          {article?.title}
        </h3>

        {/* Summary */}
        <p className={`text-muted-foreground mb-3 ${
          isFeatured ? 'text-sm line-clamp-3' : 'text-sm line-clamp-2'
        }`}>
          {article?.summary}
        </p>

        {/* Source and Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon name="Globe" size={14} className="text-muted-foreground" />
            <span className="text-xs text-muted-foreground font-medium">
              {article?.source}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-xs"
            >
              Read More
              <Icon name="ExternalLink" size={12} className="ml-1" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
