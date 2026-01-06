import React, { useState, useEffect } from 'react';
import { WeatherCard } from './components/WeatherCard';
import { ForecastCard } from './components/ForecastCard';
import { SearchBar } from './components/SearchBar';
import { ThemeToggle } from './components/ThemeToggle';
import { 
  fetchCurrentWeather, 
  fetchWeatherForecast,
  getDemoWeatherData,
  getDemoForecast
} from './services/weatherService';
import { WeatherData, ForecastDay } from './types/weather.types';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [city, setCity] = useState('London');
  const [searchInput, setSearchInput] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadWeatherData = async (cityName: string) => {
    setLoading(true);
    setError('');
    
    try {
      const [currentWeather, weatherForecast] = await Promise.all([
        fetchCurrentWeather(cityName),
        fetchWeatherForecast(cityName)
      ]);
      
      setWeather(currentWeather);
      setForecast(weatherForecast);
      setLoading(false);
    } catch (err) {
      setError('Unable to fetch weather data. Using demo data.');
      setWeather(getDemoWeatherData());
      setForecast(getDemoForecast());
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWeatherData(city);
  }, [city]);

  const handleSearch = () => {
    if (searchInput.trim()) {
      setCity(searchInput);
      setSearchInput('');
    }
  };

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${
        darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-400 to-blue-600'
      }`}>
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-white"></div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-all duration-500 ${
      darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-400 via-blue-500 to-purple-600'
    }`}>
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className={`text-4xl font-bold ${darkMode ? 'text-white' : 'text-white'}`}>
            Weather App
          </h1>
          <ThemeToggle darkMode={darkMode} onToggle={() => setDarkMode(!darkMode)} />
        </div>

        <SearchBar
          value={searchInput}
          onChange={setSearchInput}
          onSearch={handleSearch}
          darkMode={darkMode}
        />

        {error && (
          <div className="max-w-md mx-auto mb-4 p-3 bg-yellow-500/20 backdrop-blur-md rounded-lg text-white text-center">
            {error}
          </div>
        )}

        {weather && <WeatherCard weather={weather} darkMode={darkMode} />}
        <ForecastCard forecast={forecast} darkMode={darkMode} />
      </div>
    </div>
  );
};

export default App;
