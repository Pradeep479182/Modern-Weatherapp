import React from 'react';
import { ForecastDay } from '../types/weather.types';
import { getWeatherIcon } from '../utils/weatherIcons';

interface ForecastCardProps {
  forecast: ForecastDay[];
  darkMode: boolean;
}

export const ForecastCard: React.FC<ForecastCardProps> = ({ forecast, darkMode }) => {
  return (
    <div className="max-w-6xl mx-auto">
      <h3 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-white'}`}>
        5 Day Forecast
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {forecast.map((day, index) => (
          <div
            key={index}
            className={`p-6 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 ${
              darkMode 
                ? 'bg-gray-800 shadow-xl' 
                : 'bg-white/20 backdrop-blur-lg shadow-xl'
            }`}
          >
            <p className={`text-lg font-semibold mb-3 ${darkMode ? 'text-white' : 'text-white'}`}>
              {day.date}
            </p>
            <div className="flex justify-center mb-3">
              {getWeatherIcon(day.condition)}
            </div>
            <p className={`text-3xl font-bold text-center ${darkMode ? 'text-white' : 'text-white'}`}>
              {day.temp}°
            </p>
            <p className={`text-center mt-2 ${darkMode ? 'text-gray-300' : 'text-white/80'}`}>
              {day.condition}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};