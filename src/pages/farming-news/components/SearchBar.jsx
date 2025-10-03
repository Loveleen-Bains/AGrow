import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SearchBar = ({ onSearch, suggestions = [] }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleSearch = (query) => {
    setSearchQuery(query);
    onSearch(query);
    setShowSuggestions(false);
  };

  const handleInputChange = (e) => {
    const value = e?.target?.value;
    setSearchQuery(value);
    setShowSuggestions(value?.length > 0 && suggestions?.length > 0);
  };

  const handleSuggestionClick = (suggestion) => {
    handleSearch(suggestion);
  };

  return (
    <div className="relative mb-6">
      <div className="relative">
        <Input
          type="search"
          placeholder="Search news, schemes, or topics..."
          value={searchQuery}
          onChange={handleInputChange}
          className="pl-10 pr-12"
        />
        <Icon 
          name="Search" 
          size={18} 
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
        />
        {searchQuery && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleSearch('')}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8"
          >
            <Icon name="X" size={16} />
          </Button>
        )}
      </div>
      {/* Search Suggestions */}
      {showSuggestions && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setShowSuggestions(false)}
          />
          <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-lg shadow-agricultural-md z-50 max-h-60 overflow-y-auto">
            {suggestions?.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full px-4 py-3 text-left hover:bg-muted transition-colors duration-150 flex items-center space-x-3 border-b border-border last:border-b-0"
              >
                <Icon name="Search" size={16} className="text-muted-foreground" />
                <span className="font-body text-sm text-popover-foreground">
                  {suggestion}
                </span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default SearchBar;
