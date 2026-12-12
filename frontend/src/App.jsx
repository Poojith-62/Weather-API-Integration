import React, { useState, useEffect } from 'react';
import weatherBg1 from './assets/weather.jpg';

function App() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async (cityName) => {
    if (!cityName) return;
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`/api/weather?city=${encodeURIComponent(cityName)}`);
      const data = await response.json();

      if (response.ok && !data.error) {
        setWeatherData(data);
      } else {
        setError(data.error || 'Failed to fetch weather data. Please check the city name.');
        setWeatherData(null);
      }
    } catch (err) {
      console.error(err);
      setError('Could not connect to the server. Please ensure the backend is running.');
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather('London');
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = city.trim();
    if (!trimmed) {
      setError('Please enter a city name');
      return;
    }
    fetchWeather(trimmed);
  };

  const getBackgroundImage = () => {
    return weatherBg1;
  };

  return (
    <div className="app-container">
      <div 
        className="bg-overlay" 
        style={{ backgroundImage: `url(${getBackgroundImage()})` }} 
      />

      <div className="weather-card">
        <header className="app-header">
          <h1 className="app-title">Weather Sphere</h1>
          <p className="app-subtitle">Real-time global weather insights</p>
        </header>

        <form onSubmit={handleSearch} className="search-wrapper">
          <input
            type="text"
            className="search-input"
            placeholder="Search for a city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            disabled={loading}
          />
          <button type="submit" className="search-button" disabled={loading}>
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>

        {loading && (
          <div className="status-container">
            <div className="spinner"></div>
            <p style={{ color: '#cbd5e1', fontWeight: 500 }}>Fetching weather patterns...</p>
          </div>
        )}

        {error && !loading && (
          <div className="status-container">
            <div className="error-message">{error}</div>
          </div>
        )}

        {weatherData && !loading && !error && (
          <div className="weather-info">
            <div className="location-container">
              <span className="city-name">{weatherData.city}</span>
              {weatherData.country && (
                <span className="country-badge">{weatherData.country}</span>
              )}
            </div>
            
            <p className="weather-condition">{weatherData.condition}</p>

            <div className="temperature-display">
              <span className="temp-number">{Math.round(weatherData.temperature)}</span>
              <span className="temp-unit">°C</span>
            </div>

            <div className="details-grid">
              <div className="detail-card">
                <div className="card-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                </div>
                <div className="card-content">
                  <span className="card-label">Humidity</span>
                  <span className="card-value">{weatherData.humidity}%</span>
                </div>
              </div>

              <div className="detail-card">
                <div className="card-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
                  </svg>
                </div>
                <div className="card-content">
                  <span className="card-label">Wind</span>
                  <span className="card-value">{weatherData.windSpeed} m/s</span>
                </div>
              </div>

              <div className="detail-card">
                <div className="card-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                    <circle cx="12" cy="12" r="4" />
                  </svg>
                </div>
                <div className="card-content">
                  <span className="card-label">Outlook</span>
                  <span className="card-value" style={{ textTransform: 'capitalize', fontSize: '0.95rem' }}>
                    {weatherData.condition.split(' ')[0]}
                  </span>
                </div>
              </div>

              <div className="detail-card">
                <div className="card-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
                  </svg>
                </div>
                <div className="card-content">
                  <span className="card-label">System</span>
                  <span className="card-value">Active</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
