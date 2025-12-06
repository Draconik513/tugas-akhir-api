import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'
import jwt from 'jsonwebtoken'
import env from '#start/env'

export default class AuthMiddleware {
  async handle({ request, response }: HttpContext, next: NextFn) {
    const token = request.header('authorization')?.replace('Bearer ', '')
    
    if (!token) {
      return response.status(401).json({
        success: false,
        message: 'Access token required'
      })
    }

    try {
      const jwtSecret = env.get('JWT_SECRET', 'default-secret')
      jwt.verify(token, jwtSecret)
      await next()
    } catch (error) {
      return response.status(401).json({
        success: false,
        message: 'Invalid token'
      })
    }
  }
}