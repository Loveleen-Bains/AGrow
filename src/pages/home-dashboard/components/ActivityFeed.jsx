import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ActivityFeed = ({ activities }) => {
  const navigate = useNavigate();

  const getActivityIcon = (type) => {
    const icons = {
      'disease-detection': 'Search',
      'news': 'Newspaper',
      'market': 'TrendingUp',
      'carbon-credit': 'Leaf',
      'disaster': 'AlertTriangle'
    };
    return icons?.[type] || 'Activity';
  };

  const getActivityColor = (type) => {
    const colors = {
      'disease-detection': '#3B82F6',
      'news': '#8B5CF6',
      'market': '#10B981',
      'carbon-credit': '#059669',
      'disaster': '#F59E0B'
    };
    return colors?.[type] || '#6B7280';
  };

  const handleActivityClick = (activity) => {
    if (activity?.path) {
      navigate(activity?.path);
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading font-semibold text-foreground">
          Recent Activity
        </h3>
        <Button variant="ghost" size="sm">
          View All
        </Button>
      </div>
      <div className="space-y-4">
        {activities?.map((activity) => (
          <div 
            key={activity?.id} 
            className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted cursor-pointer transition-colors duration-150"
            onClick={() => handleActivityClick(activity)}
          >
            <div 
              className="flex items-center justify-center w-10 h-10 rounded-full flex-shrink-0"
              style={{ backgroundColor: `${getActivityColor(activity?.type)}20` }}
            >
              <Icon 
                name={getActivityIcon(activity?.type)} 
                size={18} 
                color={getActivityColor(activity?.type)} 
              />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="font-body text-sm font-medium text-foreground line-clamp-2">
                    {activity?.title}
                  </p>
                  <p className="font-body text-xs text-muted-foreground mt-1 line-clamp-1">
                    {activity?.description}
                  </p>
                </div>
                
                {activity?.image && (
                  <div className="w-12 h-12 ml-3 flex-shrink-0 overflow-hidden rounded-lg">
                    <Image 
                      src={activity?.image} 
                      alt={activity?.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
              
              <div className="flex items-center justify-between mt-2">
                <span className="font-caption text-xs text-muted-foreground">
                  {activity?.timestamp}
                </span>
                {activity?.isBookmarked && (
                  <Icon name="Bookmark" size={14} color="var(--color-accent)" />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;
