import React from 'react';
import Icon from '../../../components/AppIcon';

const MarketSummaryCards = ({ summaryData }) => {
  const cards = [
    {
      id: 'highest',
      title: 'Highest Rate',
      value: `₹${summaryData?.highest?.rate}`,
      subtitle: `${summaryData?.highest?.crop} - ${summaryData?.highest?.mandi}`,
      icon: 'TrendingUp',
      color: 'text-success',
      bgColor: 'bg-success/10',
      change: `+${summaryData?.highest?.change}%`
    },
    {
      id: 'lowest',
      title: 'Lowest Rate',
      value: `₹${summaryData?.lowest?.rate}`,
      subtitle: `${summaryData?.lowest?.crop} - ${summaryData?.lowest?.mandi}`,
      icon: 'TrendingDown',
      color: 'text-error',
      bgColor: 'bg-error/10',
      change: `${summaryData?.lowest?.change}%`
    },
    {
      id: 'average',
      title: 'Average Rate',
      value: `₹${summaryData?.average?.rate}`,
      subtitle: `Across ${summaryData?.average?.mandis} mandis`,
      icon: 'BarChart3',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      change: `${summaryData?.average?.change}%`
    },
    {
      id: 'volume',
      title: 'Market Volume',
      value: `${summaryData?.volume?.total} MT`,
      subtitle: `${summaryData?.volume?.transactions} transactions`,
      icon: 'Package',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      change: `+${summaryData?.volume?.change}%`
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards?.map((card) => (
        <div
          key={card?.id}
          className="bg-card border border-border rounded-lg p-4 shadow-agricultural-sm hover:shadow-agricultural-md transition-shadow duration-200"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <div className={`p-2 rounded-lg ${card?.bgColor}`}>
                  <Icon name={card?.icon} size={20} className={card?.color} />
                </div>
                <h3 className="font-heading font-medium text-sm text-muted-foreground">
                  {card?.title}
                </h3>
              </div>
              
              <div className="space-y-1">
                <p className="text-2xl font-heading font-bold text-foreground">
                  {card?.value}
                </p>
                <p className="text-xs text-muted-foreground">
                  {card?.subtitle}
                </p>
              </div>
            </div>
            
            <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
              card?.change?.startsWith('+') ? 'bg-success/10 text-success' : 
              card?.change?.startsWith('-') ? 'bg-error/10 text-error' : 
              'bg-muted text-muted-foreground'
            }`}>
              <Icon 
                name={card?.change?.startsWith('+') ? 'ArrowUp' : card?.change?.startsWith('-') ? 'ArrowDown' : 'Minus'} 
                size={12} 
              />
              <span>{card?.change}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MarketSummaryCards;
