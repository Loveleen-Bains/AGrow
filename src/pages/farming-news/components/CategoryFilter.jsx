import React from 'react';
import Button from '../../../components/ui/Button';

const CategoryFilter = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {categories?.map((category) => (
        <Button
          key={category?.id}
          variant={activeCategory === category?.id ? "default" : "outline"}
          size="sm"
          onClick={() => onCategoryChange(category?.id)}
          className="flex items-center space-x-2"
        >
          <span>{category?.name}</span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            activeCategory === category?.id 
              ? 'bg-primary-foreground text-primary' 
              : 'bg-muted text-muted-foreground'
          }`}>
            {category?.count}
          </span>
        </Button>
      ))}
    </div>
  );
};

export default CategoryFilter;
