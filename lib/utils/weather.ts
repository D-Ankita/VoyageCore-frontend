import { WeatherData } from '@/types';

const WEATHER_API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
const WEATHER_API_BASE = 'https://api.openweathermap.org/data/2.5';

export async function getWeatherForecast(
  lat: number,
  lng: number,
  days: number = 7
): Promise<WeatherData[]> {
  if (!WEATHER_API_KEY) {
    console.warn('Weather API key not configured');
    return [];
  }

  try {
    const response = await fetch(
      `${WEATHER_API_BASE}/forecast?lat=${lat}&lon=${lng}&appid=${WEATHER_API_KEY}&units=metric`
    );

    if (!response.ok) {
      throw new Error('Weather API request failed');
    }

    const data = await response.json();

    // Process the forecast data
    const forecast: WeatherData[] = [];
    const processedDates = new Set<string>();

    for (const item of data.list) {
      const date = new Date(item.dt * 1000);
      const dateString = date.toISOString().split('T')[0];

      if (!processedDates.has(dateString) && processedDates.size < days) {
        forecast.push({
          date: dateString,
          temp: {
            min: Math.round(item.main.temp_min),
            max: Math.round(item.main.temp_max),
            unit: 'C',
          },
          condition: item.weather[0].main,
          icon: item.weather[0].icon,
          humidity: item.main.humidity,
          precipitation: item.pop * 100,
        });
        processedDates.add(dateString);
      }
    }

    return forecast;
  } catch (error) {
    console.error('Failed to fetch weather data:', error);
    return [];
  }
}

export async function getCurrentWeather(lat: number, lng: number): Promise<WeatherData | null> {
  if (!WEATHER_API_KEY) {
    console.warn('Weather API key not configured');
    return null;
  }

  try {
    const response = await fetch(
      `${WEATHER_API_BASE}/weather?lat=${lat}&lon=${lng}&appid=${WEATHER_API_KEY}&units=metric`
    );

    if (!response.ok) {
      throw new Error('Weather API request failed');
    }

    const data = await response.json();

    return {
      date: new Date().toISOString().split('T')[0],
      temp: {
        min: Math.round(data.main.temp_min),
        max: Math.round(data.main.temp_max),
        unit: 'C',
      },
      condition: data.weather[0].main,
      icon: data.weather[0].icon,
      humidity: data.main.humidity,
      precipitation: 0,
    };
  } catch (error) {
    console.error('Failed to fetch current weather:', error);
    return null;
  }
}

export function getWeatherIconUrl(icon: string): string {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`;
}

