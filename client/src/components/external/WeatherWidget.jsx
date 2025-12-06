// src/components/external/WeatherWidget.jsx
import React, { useState, useEffect } from 'react';
import { publicAPI } from '../../services/api';
import './WeatherWidget.css';

const WeatherWidget = ({ city = 'Jakarta' }) => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForecast, setShowForecast] = useState(false);
  const [selectedForecast, setSelectedForecast] = useState(null);

  useEffect(() => {
    fetchWeatherData();
  }, [city]);

  const fetchWeatherData = async () => {
    try {
      setLoading(true);
      const [weatherRes, forecastRes] = await Promise.all([
        publicAPI.getWeather(city),
        publicAPI.getWeatherForecast(city)
      ]);
      
      if (weatherRes.data.success) {
        setWeather(weatherRes.data.data);
      }
      
      if (forecastRes.data.success) {
        setForecast(forecastRes.data.data.slice(0, 5));
      }
      
      setError(null);
    } catch (err) {
      setError('Failed to load weather data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  const handleForecastClick = (day, index) => {
    setSelectedForecast(selectedForecast === index ? null : index);
  };

  if (loading) return <div className="text-center py-3">Loading weather...</div>;
  if (error) return <div className="text-danger text-center py-3">{error}</div>;
  if (!weather) return null;

  return (
    <div className="card shadow-sm h-100">
      <div className="card-header bg-info text-white d-flex justify-content-between align-items-center">
        <h6 className="mb-0">🌤️ Weather</h6>
        <div className="d-flex gap-2">
          <button 
            className="btn btn-sm btn-light weather-toggle-btn"
            onClick={() => setShowForecast(!showForecast)}
            title={showForecast ? 'Hide Forecast' : 'Show 5-Day Forecast'}
          >
            {showForecast ? '📊 Hide' : '📈 Forecast'}
          </button>
          <button 
            className="btn btn-sm btn-light weather-toggle-btn"
            onClick={fetchWeatherData}
            disabled={loading}
            title="Refresh Weather Data"
          >
            🔄
          </button>
        </div>
      </div>
      <div className="card-body text-center">
        <div className="d-flex justify-content-center mb-3">
          <img 
            src={getWeatherIcon(weather.icon)} 
            alt={weather.description}
            width="80"
            height="80"
          />
        </div>
        
        <h3 className="mb-2">{weather.temperature}°C</h3>
        <p className="text-muted mb-2">{weather.description}</p>
        
        <div className="row text-start small mt-3">
          <div className="col-6 mb-2">
            <span className="text-muted">Feels like:</span>
            <div className="fw-bold">{weather.feels_like}°C</div>
          </div>
          <div className="col-6 mb-2">
            <span className="text-muted">Humidity:</span>
            <div className="fw-bold">{weather.humidity}%</div>
          </div>
          <div className="col-6 mb-2">
            <span className="text-muted">Wind:</span>
            <div className="fw-bold">{weather.wind_speed} m/s</div>
          </div>
          <div className="col-6 mb-2">
            <span className="text-muted">Location:</span>
            <div className="fw-bold">{weather.city}, {weather.country}</div>
          </div>
        </div>

        <div className="mt-3 pt-3 border-top">
          <div className="d-flex justify-content-between small">
            <div>
              <div className="text-muted">Sunrise</div>
              <div>🌅 {weather.sunrise}</div>
            </div>
            <div>
              <div className="text-muted">Sunset</div>
              <div>🌇 {weather.sunset}</div>
            </div>
          </div>
        </div>
        
        {showForecast && forecast.length > 0 && (
          <div className="mt-3 pt-3 border-top">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="mb-0 text-primary">📅 5-Day Forecast</h6>
              <small className="text-muted">Detailed Weather</small>
            </div>
            <div className="forecast-container">
              {forecast.map((day, index) => {
                const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
                const date = new Date(day.date);
                const dayName = dayNames[date.getDay()];
                
                return (
                  <div key={index} className="forecast-item mb-2 border rounded bg-light">
                    <div 
                      className="p-2 d-flex justify-content-between align-items-center"
                      onClick={() => handleForecastClick(day, index)}
                      style={{cursor: 'pointer'}}
                    >
                      <div className="d-flex align-items-center">
                        <div className="me-3 text-center forecast-day-name">
                          <div className="fw-bold small text-primary">{dayName}</div>
                          <div className="text-muted" style={{fontSize: '0.7rem'}}>
                            {isNaN(date.getDate()) ? 'N/A' : date.getDate()}
                          </div>
                        </div>
                        <img 
                          src={getWeatherIcon(day.icon)} 
                          alt={day.description}
                          width="35"
                          height="35"
                          className="me-2"
                        />
                        <div>
                          <div className="fw-bold">{day.temperature || 'N/A'}°C</div>
                          <div className="text-muted small text-capitalize">
                            {day.description || 'No description'}
                          </div>
                        </div>
                      </div>
                      <div className="text-end">
                        <div className="d-flex flex-column align-items-end">
                          <div className="text-muted small mb-1">
                            💧 {day.humidity || 'N/A'}%
                          </div>
                          <div className="text-primary small">
                            {selectedForecast === index ? '▲' : '▼'}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {selectedForecast === index && (
                      <div className="px-3 pb-2 border-top bg-white">
                        <div className="row mt-2 small">
                          <div className="col-6">
                            <div className="text-muted">Feels like:</div>
                            <div className="fw-bold">{day.feels_like || day.temperature}°C</div>
                          </div>
                          <div className="col-6">
                            <div className="text-muted">Wind Speed:</div>
                            <div className="fw-bold">{day.wind_speed || 'N/A'} m/s</div>
                          </div>
                          <div className="col-6 mt-2">
                            <div className="text-muted">Pressure:</div>
                            <div className="fw-bold">{day.pressure || 'N/A'} hPa</div>
                          </div>
                          <div className="col-6 mt-2">
                            <div className="text-muted">Visibility:</div>
                            <div className="fw-bold">{day.visibility || 'Good'}</div>
                          </div>
                        </div>
                        <div className="mt-2 pt-2 border-top">
                          <div className="text-muted small">Full Date:</div>
                          <div className="fw-bold small">
                            {new Date(day.date).toLocaleDateString('id-ID', {
                              weekday: 'long',
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="text-center mt-2">
              <small className="text-muted">
                👆 Klik item forecast untuk melihat detail lengkap
              </small>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherWidget;