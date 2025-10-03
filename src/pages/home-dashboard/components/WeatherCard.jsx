import React from 'react';
import Icon from '../../../components/AppIcon';

const WeatherCard = ({ weather, location }) => {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-sky-50 rounded-lg p-4 border border-blue-100">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full">
            <Icon name={weather?.icon} size={24} color="#3B82F6" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-foreground text-lg">
              {weather?.temperature}°C
            </h3>
            <p className="font-body text-sm text-muted-foreground">
              {weather?.condition}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-body text-sm text-muted-foreground">
            <Icon name="MapPin" size={14} className="inline mr-1" />
            {location}
          </p>
          <p className="font-caption text-xs text-muted-foreground mt-1">
            Humidity: {weather?.humidity}%
          </p>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between text-xs">
        <span className="font-caption text-muted-foreground">
          Wind: {weather?.windSpeed} km/h
        </span>
        <span className="font-caption text-muted-foreground">
          UV Index: {weather?.uvIndex}
        </span>
      </div>
    </div>
  );
};

export default WeatherCard;
