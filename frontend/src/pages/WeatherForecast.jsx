import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Cloud, Sun, Droplets, Wind } from 'lucide-react';
import { ENDPOINTS } from '../config/api';

const weatherCodeMap = {
  0: { label: 'Clear sky', icon: Sun },
  1: { label: 'Mainly clear', icon: Sun },
  2: { label: 'Partly cloudy', icon: Cloud },
  3: { label: 'Overcast', icon: Cloud },
  45: { label: 'Fog', icon: Cloud },
  51: { label: 'Light drizzle', icon: Cloud },
  61: { label: 'Rain', icon: Cloud },
};

const WeatherForecast = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await axios.get(ENDPOINTS.WEATHER_FORECAST);
        setData(response.data);
      } catch (err) {
        setError('Unable to load live weather data right now.');
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50">Loading forecast...</div>;
  }

  if (error) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50">{error}</div>;
  }

  const current = data?.current || {};
  const forecast = data?.forecast || [];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 px-4 py-8">
      <div className="mx-auto max-w-5xl rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">Live weather</p>
            <h1 className="text-3xl font-bold text-primary">Forecast for {data?.location || 'your farm'}</h1>
          </div>
          <div className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white">Updated from live API</div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="rounded-2xl border border-gray-200 bg-primary p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.8)' }}>Current conditions</p>
                <p className="text-5xl font-black">{(current.temperature ?? '--') + '\u00B0' + 'C'}</p>
              </div>
              <div className="rounded-full bg-white/10 p-4"><Sun size={36} /></div>
            </div>
            <div className="mt-6 flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2"><Droplets size={16} />Humidity {current.humidity ?? '--'}%</div>
              <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2"><Wind size={16} />Wind {current.wind_speed ?? '--'} km/h</div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
            <h2 className="text-lg font-semibold text-primary">Next 7 days</h2>
            <div className="mt-4 space-y-3">
              {forecast.slice(0, 5).map((day, index) => {
                const weather = weatherCodeMap[day.weather_code] || weatherCodeMap[0];
                const Icon = weather.icon;
                return (
                  <div key={`${day.date}-${index}`} className="flex items-center justify-between rounded-lg bg-white px-3 py-2 shadow-sm">
                    <div className="flex items-center gap-3">
                      <Icon size={20} className="text-primary-container" />
                      <div>
                        <p className="font-semibold text-gray-800">{new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}</p>
                        <p className="text-sm text-gray-500">{weather.label}</p>
                      </div>
                    </div>
                    <p className="text-sm font-semibold text-primary">{day.max_temp + '\u00B0'} / {day.min_temp + '\u00B0'}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherForecast;
