import React from 'react';
import { Cloud, CloudRain, Sun, CloudSnow } from 'lucide-react';

export const getWeatherIcon = (condition: string, className?: string) => {
  const iconClass = className || "w-16 h-16";
  
  switch (condition.toLowerCase()) {
    case 'clear':
    case 'sunny':
      return <Sun className={`${iconClass} text-yellow-400 animate-pulse`} />;
    case 'rain':
    case 'drizzle':
      return <CloudRain className={`${iconClass} text-blue-400`} />;
    case 'snow':
      return <CloudSnow className={`${iconClass} text-blue-200`} />;
    case 'clouds':
    case 'cloudy':
      return <Cloud className={`${iconClass} text-gray-400`} />;
    default:
      return <Sun className={`${iconClass} text-yellow-400`} />;
  }
};