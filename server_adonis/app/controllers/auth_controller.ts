// app/controllers/auth_controller.ts
import type { HttpContext } from '@adonisjs/core/http'
import { EmployeeModel } from '#models/employee'
import mongodbService from '#services/mongodb'
import jwtService from '#services/jwt_service'

export default class AuthController {
  async register({ request, response }: HttpContext) {
    try {
      await mongodbService.connect()

      const { name, email, password } = request.only(['name', 'email', 'password'])

      // Check if email already exists
      const existingEmployee = await EmployeeModel.findOne({ email })
      if (existingEmployee) {
        return response.status(400).json({
          success: false,
          message: 'Email already exists',
        })
      }

      // Create new employee
      const employee = new EmployeeModel({
        name,
        email,
        password,
      })

      await employee.save()

      // Generate JWT token - PERBAIKAN: payload sederhana
      const token = jwtService.generateToken({
        userId: employee._id.toString(),
        email: employee.email,
      })

      return response.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: {
          user: {
            id: employee._id,
            name: employee.name,
            email: employee.email,
          },
          token: token, // PERBAIKAN: tanpa .value
        },
      })
    } catch (error: any) {
      console.error('Registration error:', error)
      return response.status(500).json({
        success: false,
        message: 'Internal server error',
      })
    }
  }
  async login({ request, response }: HttpContext) {
    try {
      console.log('🔐 Login attempt received')

      await mongodbService.connect()

      const { email, password } = request.only(['email', 'password'])
      console.log('Login attempt for email:', email)

      // Find employee by email
      const employee = await EmployeeModel.findOne({ email })
      console.log('User found:', employee ? 'Yes' : 'No')

      if (!employee) {
        console.log('❌ User not found for email:', email)
        return response.status(400).json({
          success: false,
          message: 'Invalid email or password',
        })
      }

      // Verify password
      const isValidPassword = await (employee as any).verifyPassword(password)
      console.log('Password valid:', isValidPassword)

      if (!isValidPassword) {
        console.log('❌ Invalid password for email:', email)
        return response.status(400).json({
          success: false,
          message: 'Invalid email or password',
        })
      }

      // Generate JWT token
      const token = jwtService.generateToken({
        userId: employee._id.toString(),
        email: employee.email,
      })

      console.log('✅ Login successful for:', email)

      return response.status(200).json({
        success: true,
        message: 'Login successful',
        data: {
          user: {
            id: employee._id,
            name: employee.name,
            email: employee.email,
          },
          token: token,
        },
      })
    } catch (error: any) {
      console.error('❌ Login error:', error)
      return response.status(500).json({
        success: false,
        message: 'Internal server error during login',
        error: error.message,
      })
    }
  }

  async getUsers({ request, response }: HttpContext) {
    try {
      // Verify token
      const token = request.header('Authorization')?.replace('Bearer ', '')
      if (!token) {
        return response.status(401).json({
          success: false,
          message: 'Access token required',
        })
      }

      const decoded = jwtService.verifyToken(token)
      console.log('Accessing users by:', decoded.email) // Gunakan variable decoded

      await mongodbService.connect()
      const users = await EmployeeModel.find({}).select('-password')

      return response.json({
        success: true,
        data: users,
        accessedBy: decoded.email, // Tambahkan info siapa yang akses
      })
    } catch (error: any) {
      return response.status(401).json({
        success: false,
        message: 'Invalid token',
      })
    }
  }

  async getUserProfile({ request, response }: HttpContext) {
    try {
      // Verify token
      const token = request.header('Authorization')?.replace('Bearer ', '')
      if (!token) {
        return response.status(401).json({
          success: false,
          message: 'Access token required',
        })
      }

      const decoded = jwtService.verifyToken(token)
      console.log('Profile access by:', decoded.email) // Gunakan variable decoded

      await mongodbService.connect()
      const user = await EmployeeModel.findById(decoded.userId).select('-password')

      if (!user) {
        return response.status(404).json({
          success: false,
          message: 'User not found',
        })
      }

      return response.json({
        success: true,
        data: user,
        tokenInfo: {
          issuedFor: decoded.email,
          userId: decoded.userId,
        },
      })
    } catch (error: any) {
      return response.status(401).json({
        success: false,
        message: 'Invalid token',
      })
    }
  }

  // Tambahkan endpoint untuk update profile
  async updateProfile({ request, response }: HttpContext) {
    try {
      // Verify token
      const token = request.header('Authorization')?.replace('Bearer ', '')
      if (!token) {
        return response.status(401).json({
          success: false,
          message: 'Access token required',
        })
      }

      const decoded = jwtService.verifyToken(token)
      const { name } = request.only(['name'])

      await mongodbService.connect()
      const user = await EmployeeModel.findByIdAndUpdate(
        decoded.userId,
        { name },
        { new: true }
      ).select('-password')

      if (!user) {
        return response.status(404).json({
          success: false,
          message: 'User not found',
        })
      }

      return response.json({
        success: true,
        message: 'Profile updated successfully',
        data: user,
      })
    } catch (error: any) {
      return response.status(500).json({
        success: false,
        message: 'Failed to update profile',
      })
    }
  }
}
