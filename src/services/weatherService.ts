import { WeatherData, ForecastDay, WeatherAPIResponse, ForecastAPIResponse } from '../types/weather.types';

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY || 'your_api_key_here';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const fetchCurrentWeather = async (city: string): Promise<WeatherData> => {
  const response = await fetch(
    `${BASE_URL}/weather?q=${city}&units=metric&appid=${API_KEY}`
  );
  
  if (!response.ok) {
    throw new Error('City not found');
  }
  
  const data: WeatherAPIResponse = await response.json();
  
  return {
    location: data.name,
    temp: Math.round(data.main.temp),
    condition: data.weather[0].main,
    humidity: data.main.humidity,
    windSpeed: Math.round(data.wind.speed * 3.6),
    visibility: Math.round(data.visibility / 1000),
    pressure: data.main.pressure,
    feelsLike: Math.round(data.main.feels_like),
    icon: data.weather[0].icon
  };
};

export const fetchWeatherForecast = async (city: string): Promise<ForecastDay[]> => {
  const response = await fetch(
    `${BASE_URL}/forecast?q=${city}&units=metric&appid=${API_KEY}`
  );
  
  const data: ForecastAPIResponse = await response.json();
  
  return data.list
    .filter((_, index) => index % 8 === 0)
    .slice(0, 5)
    .map((item) => ({
      date: new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' }),
      temp: Math.round(item.main.temp),
      condition: item.weather[0].main,
      icon: item.weather[0].icon
    }));
};

export const getDemoWeatherData = (): WeatherData => ({
  location: 'London',
  temp: 16,
  condition: 'Sunny',
  humidity: 65,
  windSpeed: 15,
  visibility: 10,
  pressure: 1013,
  feelsLike: 15,
  icon: '01d'
});

export const getDemoForecast = (): ForecastDay[] => [
  { date: 'Mon', temp: 16, condition: 'Sunny', icon: '01d' },
  { date: 'Tue', temp: 10, condition: 'Rain', icon: '10d' },
  { date: 'Wed', temp: 15, condition: 'Cloudy', icon: '03d' },
  { date: 'Thu', temp: 11, condition: 'Rain', icon: '10d' },
  { date: 'Fri', temp: 18, condition: 'Sunny', icon: '01d' }
];