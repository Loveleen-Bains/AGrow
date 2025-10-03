import React, { useState } from 'react';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const FilterControls = ({ filters, onFiltersChange, onRefresh, lastUpdated }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const districtOptions = [
    { value: 'all', label: 'All Districts' },
    { value: 'amritsar', label: 'Amritsar' },
    { value: 'ludhiana', label: 'Ludhiana' },
    { value: 'jalandhar', label: 'Jalandhar' },
    { value: 'patiala', label: 'Patiala' },
    { value: 'bathinda', label: 'Bathinda' },
    { value: 'mohali', label: 'Mohali' },
    { value: 'gurdaspur', label: 'Gurdaspur' },
    { value: 'hoshiarpur', label: 'Hoshiarpur' },
    { value: 'kapurthala', label: 'Kapurthala' },
    { value: 'sangrur', label: 'Sangrur' }
  ];

  const cropOptions = [
    { value: 'all', label: 'All Crops' },
    { value: 'wheat', label: 'Wheat (ਕਣਕ)' },
    { value: 'rice', label: 'Rice (ਚਾਵਲ)' },
    { value: 'maize', label: 'Maize (ਮੱਕੀ)' },
    { value: 'sugarcane', label: 'Sugarcane (ਗੰਨਾ)' },
    { value: 'cotton', label: 'Cotton (ਕਪਾਹ)' },
    { value: 'mustard', label: 'Mustard (ਸਰ੍ਹੋਂ)' },
    { value: 'potato', label: 'Potato (ਆਲੂ)' },
    { value: 'onion', label: 'Onion (ਪਿਆਜ਼)' },
    { value: 'tomato', label: 'Tomato (ਟਮਾਟਰ)' }
  ];

  const periodOptions = [
    { value: '1d', label: 'Today' },
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 3 Months' }
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-agricultural-sm">
      {/* Mobile Filter Toggle */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Filter" size={20} color="var(--color-primary)" />
          <span className="font-heading font-medium text-foreground">Filters</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
        </Button>
      </div>
      {/* Filter Controls */}
      <div className={`p-4 space-y-4 ${!isExpanded ? 'hidden md:block' : ''}`}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Select
            label="District"
            options={districtOptions}
            value={filters?.district}
            onChange={(value) => handleFilterChange('district', value)}
            className="w-full"
          />
          
          <Select
            label="Crop"
            options={cropOptions}
            value={filters?.crop}
            onChange={(value) => handleFilterChange('crop', value)}
            className="w-full"
          />
          
          <Select
            label="Time Period"
            options={periodOptions}
            value={filters?.period}
            onChange={(value) => handleFilterChange('period', value)}
            className="w-full"
          />

          <div className="flex flex-col justify-end">
            <Button
              variant="outline"
              onClick={onRefresh}
              className="w-full"
              iconName="RefreshCw"
              iconPosition="left"
            >
              Refresh
            </Button>
          </div>
        </div>

        {/* Last Updated Info */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Clock" size={16} />
            <span>Last updated: {lastUpdated}</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-sm text-success font-medium">Live</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterControls;
