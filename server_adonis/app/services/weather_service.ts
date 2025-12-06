import axios from 'axios'
import env from '#start/env'

class WeatherService {
  async getCurrentWeather(city: string = 'Jakarta') {
    try {
      const response = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
        params: {
          q: city,
          appid: env.get('WEATHER_API_KEY'),
          units: 'metric'
        }
      })

      const data = response.data
      return {
        success: true,
        data: {
          city: data.name,
          country: data.sys.country,
          temperature: Math.round(data.main.temp),
          feels_like: Math.round(data.main.feels_like),
          humidity: data.main.humidity,
          pressure: data.main.pressure,
          description: data.weather[0].description,
          icon: data.weather[0].icon,
          wind_speed: data.wind.speed,
          visibility: data.visibility,
          sunrise: new Date(data.sys.sunrise * 1000).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
          sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
        }
      }
    } catch (error: any) {
      return {
        success: false,
        message: 'Failed to fetch weather data',
        error: error.message
      }
    }
  }

  async getWeatherForecast(city: string = 'Jakarta') {
    try {
      const response = await axios.get('https://api.openweathermap.org/data/2.5/forecast', {
        params: {
          q: city,
          appid: env.get('WEATHER_API_KEY'),
          units: 'metric'
        }
      })

      const data = response.data
      const forecast = data.list.filter((_: any, index: number) => index % 8 === 0).slice(0, 5).map((item: any) => ({
        date: item.dt * 1000,
        temperature: Math.round(item.main.temp),
        description: item.weather[0].description,
        icon: item.weather[0].icon,
        humidity: item.main.humidity,
        feels_like: Math.round(item.main.feels_like),
        wind_speed: item.wind.speed,
        pressure: item.main.pressure
      }))
      
      return {
        success: true,
        data: forecast
      }
    } catch (error: any) {
      return {
        success: false,
        message: 'Failed to fetch weather forecast',
        error: error.message
      }
    }
  }
}

export default new WeatherService()
