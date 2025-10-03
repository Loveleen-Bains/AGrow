import React from 'react';
import Icon from '../../../components/AppIcon';

const MarketRateWidget = ({ rates }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading font-semibold text-foreground">
          Live Market Rates
        </h3>
        <Icon name="TrendingUp" size={20} color="var(--color-primary)" />
      </div>
      <div className="space-y-3">
        {rates?.map((rate) => (
          <div key={rate?.id} className="flex items-center justify-between py-2 border-b border-border last:border-b-0">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                <span className="text-xs font-medium text-muted-foreground">
                  {rate?.crop?.charAt(0)?.toUpperCase()}
                </span>
              </div>
              <div>
                <p className="font-body text-sm font-medium text-foreground">
                  {rate?.crop}
                </p>
                <p className="font-caption text-xs text-muted-foreground">
                  {rate?.mandi}
                </p>
              </div>
            </div>
            
            <div className="text-right">
              <p className="font-body text-sm font-semibold text-foreground">
                ₹{rate?.price}/quintal
              </p>
              <div className="flex items-center space-x-1">
                <Icon 
                  name={rate?.trend === 'up' ? 'TrendingUp' : 'TrendingDown'} 
                  size={12} 
                  color={rate?.trend === 'up' ? '#22C55E' : '#EF4444'} 
                />
                <span className={`font-caption text-xs ${
                  rate?.trend === 'up' ? 'text-success' : 'text-error'
                }`}>
                  {rate?.change}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-3 border-t border-border">
        <p className="font-caption text-xs text-muted-foreground text-center">
          Last updated: 2 hours ago
        </p>
      </div>
    </div>
  );
};

export default MarketRateWidget;
