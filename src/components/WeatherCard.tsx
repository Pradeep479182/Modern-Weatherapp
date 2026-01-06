import React from 'react';
import { MapPin, Droplets, Wind, Eye, Gauge } from 'lucide-react';
import { WeatherData } from '../types/weather.types';
import { getWeatherIcon } from '../utils/weatherIcons';

interface WeatherCardProps {
  weather: WeatherData;
  darkMode: boolean;
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ weather, darkMode }) => {
  return (
    <div className={`max-w-6xl mx-auto rounded-3xl p-8 mb-8 transition-all duration-500 transform hover:scale-[1.02] ${
      darkMode 
        ? 'bg-gray-800 shadow-2xl' 
        : 'bg-white/20 backdrop-blur-lg shadow-2xl'
    }`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <MapPin className={`w-6 h-6 ${darkMode ? 'text-blue-400' : 'text-white'}`} />
          <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-white'}`}>
            {weather.location}
          </h2>
        </div>
        <div className="text-right">
          <p className={`text-7xl font-bold ${darkMode ? 'text-white' : 'text-white'}`}>
            {weather.temp}°
          </p>
          <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-white/80'}`}>
            Feels like {weather.feelsLike}°
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center mb-8">
        {getWeatherIcon(weather.condition)}
        <p className={`text-3xl ml-4 ${darkMode ? 'text-white' : 'text-white'}`}>
          {weather.condition}
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-white/20'}`}>
          <Droplets className={`w-8 h-8 mb-2 ${darkMode ? 'text-blue-400' : 'text-white'}`} />
          <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-white/70'}`}>Humidity</p>
          <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-white'}`}>{weather.humidity}%</p>
        </div>

        <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-white/20'}`}>
          <Wind className={`w-8 h-8 mb-2 ${darkMode ? 'text-blue-400' : 'text-white'}`} />
          <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-white/70'}`}>Wind Speed</p>
          <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-white'}`}>{weather.windSpeed} km/h</p>
        </div>

        <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-white/20'}`}>
          <Eye className={`w-8 h-8 mb-2 ${darkMode ? 'text-blue-400' : 'text-white'}`} />
          <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-white/70'}`}>Visibility</p>
          <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-white'}`}>{weather.visibility} km</p>
        </div>

        <div className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-white/20'}`}>
          <Gauge className={`w-8 h-8 mb-2 ${darkMode ? 'text-blue-400' : 'text-white'}`} />
          <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-white/70'}`}>Pressure</p>
          <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-white'}`}>{weather.pressure} hPa</p>
        </div>
      </div>
    </div>
  );
};