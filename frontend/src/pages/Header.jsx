import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const storedUser = localStorage.getItem('iqfarm_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        setUser(null);
      }
    } else {
      setUser(null);
    }
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Home', icon: '🏠', path: '/' },
    { name: 'Insights', icon: '🧠', path: '/disease-detection' },
    { name: 'Forecasts', icon: '🌤️', path: '/weather-predection' },
    { name: 'Tools', icon: '🔧', path: '/SoilPredictor' },
    { name: 'News', icon: '📰', path: '/#news-section' },
  ];

  return (
    <header className={`w-full z-50 transition-all duration-500 ${scrolled ? 'bg-primary py-2 shadow-lg' : 'bg-surface py-4 border-b border-outline-variant'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-16">
        <div className="group relative overflow-hidden text-2xl font-bold md:mr-12">
          <div className="flex items-center">
            <span className={`mr-2 text-xl ${scrolled ? 'text-primary-container' : 'text-primary'}`}>🌾</span>
            <span className={`inline-block ${scrolled ? 'text-on-primary' : 'text-primary'}`}>IQFarm</span>
          </div>
        </div>

        <button
          className={`md:hidden rounded-full p-2 transition-all duration-300 ${scrolled ? 'bg-white/15' : 'bg-primary/10'}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="flex h-6 w-6 items-center justify-center relative">
            <span className={`absolute h-0.5 w-5 transform transition-all duration-300 ${menuOpen ? 'rotate-45' : '-translate-y-1.5'} ${scrolled ? 'bg-white' : 'bg-primary'}`}></span>
            <span className={`absolute h-0.5 w-5 transition-all duration-300 ${menuOpen ? 'opacity-0' : 'opacity-100'} ${scrolled ? 'bg-white' : 'bg-primary'}`}></span>
            <span className={`absolute h-0.5 w-5 transform transition-all duration-300 ${menuOpen ? '-rotate-45' : 'translate-y-1.5'} ${scrolled ? 'bg-white' : 'bg-primary'}`}></span>
          </div>
        </button>

        <nav className="hidden md:flex md:flex-grow md:items-center md:justify-between">
          <ul className="flex items-center space-x-8">
            {menuItems.map((item, index) => (
              <li key={index} className="relative" onMouseEnter={() => setActiveItem(item.name)} onMouseLeave={() => setActiveItem(null)}>
                <Link to={item.path} className={`group block py-2 text-sm transition-all duration-300 ${scrolled ? 'text-on-primary hover:text-primary-container' : 'text-on-surface hover:text-primary'}`}>
                  <span className={`relative inline-flex items-center ${activeItem === item.name ? 'font-semibold' : ''}`}>
                    {item.name}
                    <span className={`ml-2 h-1.5 w-1.5 rounded-full transition-all duration-300 ${activeItem === item.name ? 'scale-100 opacity-100 bg-primary-container' : 'scale-0 opacity-0 bg-transparent group-hover:scale-100 group-hover:opacity-100'}`}></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {user ? (
            <div className="flex items-center gap-3">
              <span className={`text-sm font-semibold ${scrolled ? 'text-white' : 'text-primary'}`}>Hello, {user.full_name.split(' ')[0]}</span>
              <button
                onClick={() => {
                  localStorage.removeItem('iqfarm_token');
                  localStorage.removeItem('iqfarm_user');
                  window.location.href = '/';
                }}
                className={`rounded-full px-6 py-2 text-sm font-semibold transition-all duration-300 ${scrolled ? 'bg-primary-container text-on-primary-container hover:bg-opacity-90' : 'bg-primary text-white hover:bg-opacity-90'}`}
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/LoginPage">
              <button className={`rounded-full px-6 py-2 text-sm font-semibold transition-all duration-300 ${scrolled ? 'bg-primary-container text-on-primary-container hover:bg-opacity-90' : 'bg-primary text-white hover:bg-opacity-90'}`}>
                Login
              </button>
            </Link>
          )}
        </nav>
      </div>

      <div className={`overflow-hidden transition-all duration-500 ease-in-out md:hidden ${menuOpen ? 'max-h-screen opacity-100 pt-6' : 'max-h-0 opacity-0'}`}>
        <ul className="flex flex-col px-6 pb-4">
          {menuItems.map((item, index) => (
              <li key={index} className={`rounded-lg px-4 transition-all duration-300 ${menuOpen ? 'translate-x-0 opacity-100' : '-translate-x-6 opacity-0'}`} style={{ transitionDelay: menuOpen ? `${index * 50}ms` : '0ms' }}>
                <Link to={item.path} className="flex items-center py-3 text-sm text-on-surface">
                  <span className="mr-3 text-primary">{item.icon}</span>
                  <span>{item.name}</span>
                </Link>
              </li>
          ))}
          <li className="mt-2 px-4 pb-2">
            <Link to="/LoginPage">
              <button className="w-full rounded-lg bg-primary py-3 text-sm font-semibold text-white">Login</button>
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;