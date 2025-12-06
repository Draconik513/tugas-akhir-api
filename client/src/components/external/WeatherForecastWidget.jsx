// src/components/external/WeatherForecastWidget.jsx
import React, { useState, useEffect } from 'react';
import { publicAPI } from '../../services/api';

const WeatherForecastWidget = ({ city = 'Jakarta' }) => {
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchForecast();
  }, [city]);

  const fetchForecast = async () => {
    try {
      setLoading(true);
      const response = await publicAPI.getWeatherForecast(city);
      
      if (response.data.success) {
        // Process forecast data to get daily forecasts
        const dailyForecasts = processForecastData(response.data.data.list);
        setForecast({
          city: response.data.data.city,
          forecasts: dailyForecasts
        });
        setError(null);
      } else {
        setError(response.data.message);
      }
    } catch (err) {
      setError('Failed to load forecast data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const processForecastData = (forecastList) => {
    const dailyData = {};
    
    forecastList.forEach(item => {
      const date = new Date(item.dt * 1000).toDateString();
      if (!dailyData[date]) {
        dailyData[date] = {
          date: item.dt * 1000,
          temperature: {
            current: item.main.temp,
            min: item.main.temp_min,
            max: item.main.temp_max
          },
          description: item.weather[0].description,
          icon: item.weather[0].icon,
          humidity: item.main.humidity
        };
      }
    });

    return Object.values(dailyData).slice(0, 5);
  };

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}.png`;
  };

  if (loading) {
    return (
      <div className="card shadow-sm">
        <div className="card-header bg-warning text-dark">
          <h6 className="mb-0">📅 5-Day Forecast</h6>
        </div>
        <div className="card-body text-center">
          <div className="spinner-border spinner-border-sm" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted mt-2 mb-0">Loading forecast...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card shadow-sm">
        <div className="card-header bg-warning text-dark d-flex justify-content-between align-items-center">
          <h6 className="mb-0">📅 5-Day Forecast</h6>
          <button 
            className="btn btn-sm btn-dark"
            onClick={fetchForecast}
          >
            🔄
          </button>
        </div>
        <div className="card-body text-center">
          <p className="text-danger mb-2">{error}</p>
          <button className="btn btn-sm btn-outline-warning" onClick={fetchForecast}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!forecast) return null;

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-warning text-dark d-flex justify-content-between align-items-center">
        <h6 className="mb-0">📅 5-Day Forecast</h6>
        <button 
          className="btn btn-sm btn-dark"
          onClick={fetchForecast}
          disabled={loading}
        >
          🔄
        </button>
      </div>
      <div className="card-body">
        <h6 className="mb-3">{forecast.city.name}, {forecast.city.country}</h6>
        <div className="row">
          {forecast.forecasts.map((day, index) => (
            <div key={index} className="col-12 mb-2">
              <div className="d-flex align-items-center justify-content-between p-2 border rounded">
                <div className="d-flex align-items-center">
                  <img 
                    src={getWeatherIcon(day.icon)}
                    alt={day.description}
                    width="40"
                    height="40"
                    className="me-2"
                  />
                  <div>
                    <div className="fw-bold small">
                      {new Date(day.date).toLocaleDateString('en-US', { 
                        weekday: 'short', 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </div>
                    <div className="text-muted small text-capitalize">
                      {day.description}
                    </div>
                  </div>
                </div>
                <div className="text-end">
                  <div className="fw-bold">{Math.round(day.temperature.current)}°C</div>
                  <div className="text-muted small">💧 {day.humidity}%</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeatherForecastWidget;