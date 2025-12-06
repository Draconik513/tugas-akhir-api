// app/controllers/external_api_controller.ts
import type { HttpContext } from '@adonisjs/core/http'
import weatherService from '#services/weather_service'

export default class ExternalApiController {
  // Weather endpoints
  async getWeather({ request, response }: HttpContext) {
    const city = request.input('city', 'Jakarta')
    const weather = await weatherService.getCurrentWeather(city)
    
    return response.json(weather)
  }

  async getWeatherForecast({ request, response }: HttpContext) {
    const city = request.input('city', 'Jakarta')
    const forecast = await weatherService.getWeatherForecast(city)
    
    return response.json(forecast)
  }


}