import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AgriDashboard = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [weatherData, setWeatherData] = useState({ temp: 28, humidity: 65 });
  const navigate = useNavigate();

  useEffect(() => {
    setIsLoaded(true);
    const interval = setInterval(() => {
      setWeatherData({
        temp: Math.floor(25 + Math.random() * 5),
        humidity: Math.floor(60 + Math.random() * 10),
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleCardClick = (cardId) => {
    switch (cardId) {
      case 1:
        navigate('/market-predection');
        break;
      case 2:
        navigate('/disease-detection');
        break;
      case 3:
        navigate('/weather-predection');
        break;
      case 4:
        navigate('/SoilPredictor');
        break;
      default:
        break;
    }
  };

  const dashboardCards = [
    {
      id: 1,
      title: 'Market Prediction',
      description: 'Forecast prices for crops using AI algorithms',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-12 w-12 text-primary transition-colors duration-300 group-hover:text-tertiary">
          <path d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
        </svg>
      ),
      notification: 3,
    },
    {
      id: 2,
      title: 'Plant Disease Detection',
      description: 'Identify plant diseases using image processing',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-12 w-12 text-primary transition-colors duration-300 group-hover:text-tertiary">
          <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      ),
      notification: 1,
    },
    {
      id: 3,
      title: 'Weather Prediction',
      description: 'Real-time weather forecasts for your farm location',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-12 w-12 text-primary transition-colors duration-300 group-hover:text-tertiary">
          <path d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      ),
      notification: 0,
    },
    {
      id: 4,
      title: 'Soil Detection',
      description: 'Know what plant to plant on your soil',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-12 w-12 text-primary transition-colors duration-300 group-hover:text-tertiary">
          <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      ),
      notification: 5,
    },
  ];

  return (
    <div className="min-h-screen w-full overflow-hidden bg-gradient-to-b from-surface to-surface-container p-6">
      <div className="mx-auto relative z-10 max-w-6xl">
        <header className="mb-12 pt-6 text-center">
          <div className={`transition-all duration-1000 ${isLoaded ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'}`}>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.28em] text-primary">Command center</p>
            <h2 className="text-4xl font-black text-primary md:text-5xl">IQFarm dashboard</h2>
          </div>

          <div className={`mt-6 inline-flex items-center rounded-full border border-outline-variant bg-white/80 px-4 py-2 text-on-surface shadow-soft transition-all duration-700 ${isLoaded ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`} style={{ transitionDelay: '400ms' }}>
            <span className="mr-2 text-tertiary">☀️</span>
            <span>{weatherData.temp + '\u00B0' + 'C'}</span>
            <span className="mx-2">|</span>
            <span>Humidity: {weatherData.humidity}%</span>
          </div>

          <div className={`mx-auto mt-6 max-w-3xl rounded-2xl border border-outline-variant bg-white/90 p-4 text-left shadow-soft transition-all duration-700 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`} style={{ transitionDelay: '500ms' }}>
            <div className="flex items-center justify-between text-sm font-semibold text-primary">
              <span>Today’s focus</span>
              <span>82% ready</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-surface-container">
              <div className="h-2 w-[82%] rounded-full bg-primary"></div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2 text-sm text-on-surface-variant">
              <span className="rounded-full bg-surface-container-low px-3 py-1">Weather watch</span>
              <span className="rounded-full bg-surface-container-low px-3 py-1">Field alerts</span>
              <span className="rounded-full bg-surface-container-low px-3 py-1">Soil and crop insights</span>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {dashboardCards.map((card, index) => (
            <div
              key={card.id}
              className="group relative flex cursor-pointer flex-col items-center overflow-hidden rounded-xl border border-outline-variant bg-white p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lg"
              onClick={() => handleCardClick(card.id)}
              style={{ transform: isLoaded ? 'translateY(0)' : 'translateY(50px)', opacity: isLoaded ? 1 : 0, transitionDelay: `${index * 100}ms` }}
            >
              {card.notification > 0 && (
                <div className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-tertiary text-xs font-bold text-white">
                  {card.notification}
                </div>
              )}

              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-surface-container-low">
                {card.icon}
              </div>

              <h3 className="mb-2 text-center text-lg font-bold text-primary">{card.title}</h3>
              <p className="text-center text-sm text-on-surface-variant">{card.description}</p>
              <button className="mt-4 w-full rounded-full bg-primary px-3 py-2 text-sm font-semibold text-white transition-all duration-300 group-hover:bg-on-primary-fixed-variant">
                Open
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 rounded-xl border border-outline-variant bg-white/80 p-4 text-on-surface shadow-soft md:grid-cols-4">
          <div className="flex items-center border-b border-surface-high p-2 md:border-b-0 md:border-r">
            <div className="mr-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary-container text-primary">📈</div>
            <div>
              <p className="text-xs text-outline">Active crops</p>
              <p className="text-xl font-bold">12,450</p>
            </div>
          </div>
          <div className="flex items-center border-b border-surface-high p-2 md:border-b-0 md:border-r">
            <div className="mr-3 flex h-10 w-10 items-center justify-center rounded-full bg-surface-container text-tertiary">👩‍🌾</div>
            <div>
              <p className="text-xs text-outline">Farm workers</p>
              <p className="text-xl font-bold">24</p>
            </div>
          </div>
          <div className="flex items-center border-b border-surface-high p-2 md:border-b-0 md:border-r">
            <div className="mr-3 flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-low text-secondary">🌾</div>
            <div>
              <p className="text-xs text-outline">Harvests</p>
              <p className="text-xl font-bold">6.2 tons</p>
            </div>
          </div>
          <div className="flex items-center p-2">
            <div className="mr-3 flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-low text-primary">🔄</div>
            <div>
              <p className="text-xs text-outline">Growing cycles</p>
              <p className="text-xl font-bold">3 active</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgriDashboard;