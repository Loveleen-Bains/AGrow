import React from 'react';

const LoadingSkeleton = ({ count = 3 }) => {
  return (
    <div className="space-y-6">
      {Array.from({ length: count })?.map((_, index) => (
        <div key={index} className="bg-card border border-border rounded-lg shadow-agricultural-sm overflow-hidden animate-pulse">
          {/* Image Skeleton */}
          <div className="h-32 bg-muted"></div>
          
          {/* Content Skeleton */}
          <div className="p-4">
            {/* Category and Date */}
            <div className="flex items-center justify-between mb-2">
              <div className="h-5 w-20 bg-muted rounded-full"></div>
              <div className="h-4 w-16 bg-muted rounded"></div>
            </div>
            
            {/* Title */}
            <div className="space-y-2 mb-3">
              <div className="h-5 bg-muted rounded w-full"></div>
              <div className="h-5 bg-muted rounded w-3/4"></div>
            </div>
            
            {/* Summary */}
            <div className="space-y-2 mb-3">
              <div className="h-4 bg-muted rounded w-full"></div>
              <div className="h-4 bg-muted rounded w-5/6"></div>
            </div>
            
            {/* Source and Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="h-4 w-4 bg-muted rounded"></div>
                <div className="h-4 w-20 bg-muted rounded"></div>
              </div>
              <div className="h-8 w-20 bg-muted rounded"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
