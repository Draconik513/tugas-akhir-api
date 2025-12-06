import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'note-app-secret-key-2024'

class JwtService {
  generateToken(payload: any): string {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: '30d' })
  }

  verifyToken(token: string): any {
    try {
      return jwt.verify(token, JWT_SECRET)
    } catch (error: any) {
      if (error.name === 'TokenExpiredError') {
        throw new Error('Token expired')
      } else if (error.name === 'JsonWebTokenError') {
        throw new Error('Invalid token')
      } else {
        throw new Error('Token verification failed')
      }
    }
  }
}

export default new JwtService()