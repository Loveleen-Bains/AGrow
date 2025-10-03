import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const FarmingTipsCard = ({ tips }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading font-semibold text-foreground">
          Today's Farming Tips
        </h3>
        <Icon name="Lightbulb" size={20} color="var(--color-accent)" />
      </div>
      <div className="space-y-4">
        {tips?.map((tip) => (
          <div key={tip?.id} className="flex items-start space-x-3">
            <div className="w-16 h-16 flex-shrink-0 overflow-hidden rounded-lg">
              <Image 
                src={tip?.image} 
                alt={tip?.title}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className="font-body text-sm font-medium text-foreground line-clamp-1 mb-1">
                {tip?.title}
              </h4>
              <p className="font-body text-xs text-muted-foreground line-clamp-2 mb-2">
                {tip?.description}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon name="Clock" size={12} color="var(--color-muted-foreground)" />
                  <span className="font-caption text-xs text-muted-foreground">
                    {tip?.readTime} min read
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Star" size={12} color="var(--color-accent)" />
                  <span className="font-caption text-xs text-muted-foreground">
                    {tip?.rating}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FarmingTipsCard;
