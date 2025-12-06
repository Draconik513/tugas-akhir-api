import mongoose from 'mongoose'

class MongoDBService {
  private isConnected = false

  async connect() {
    if (this.isConnected) {
      return
    }

    try {
      console.log('🔗 Connecting to MongoDB...')
      
      // Gunakan MongoDB Atlas atau local
      const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/noteapp'
      
      await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 10000,
        socketTimeoutMS: 45000,
      })
      
      this.isConnected = true
      console.log('✅ MongoDB connected successfully')
      
    } catch (error: any) {
      console.error('❌ MongoDB connection failed:', error.message)
      throw error
    }
  }

  async disconnect() {
    if (this.isConnected) {
      await mongoose.disconnect()
      this.isConnected = false
      console.log('✅ MongoDB disconnected')
    }
  }
}

export default new MongoDBService()