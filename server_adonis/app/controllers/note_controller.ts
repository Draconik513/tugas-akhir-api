// app/controllers/notes_controller.ts
import type { HttpContext } from '@adonisjs/core/http'
import { NoteModel } from '#models/note'
import { EmployeeModel } from '#models/employee'
import mongodbService from '#services/mongodb'
import jwtService from '#services/jwt_service'

export default class NotesController {
  async createNote({ request, response }: HttpContext) {
    try {
      console.log('📝 Create note request received')
      
      const token = request.header('Authorization')?.replace('Bearer ', '')
      console.log('Token:', token ? 'Present' : 'Missing')
      
      if (!token) {
        return response.status(401).json({
          success: false,
          message: 'Access token required'
        })
      }

      // Verify token
      const decoded = jwtService.verifyToken(token)
      console.log('Decoded token:', decoded)

      const { title, content, category } = request.only(['title', 'content', 'category'])
      console.log('Note data:', { title, content, category })

      // Connect to database
      await mongodbService.connect()
      console.log('✅ Database connected')

      // Validate user exists
      const user = await EmployeeModel.findById(decoded.userId)
      console.log('User found:', user ? 'Yes' : 'No')
      
      if (!user) {
        return response.status(404).json({
          success: false,
          message: 'User not found'
        })
      }

      // Create note
      const note = new NoteModel({
        title: title || 'Untitled Note',
        content: content || '',
        category: category || 'General',
        userId: decoded.userId
      })

      console.log('Saving note...')
      await note.save()
      console.log('✅ Note saved successfully')

      return response.status(201).json({
        success: true,
        message: 'Note created successfully',
        data: note
      })

    } catch (error: any) {
      console.error('❌ Create note error:', error)
      console.error('Error stack:', error.stack)
      return response.status(500).json({
        success: false,
        message: 'Failed to create note',
        error: error.message
      })
    }
  }

  async getNotes({ request, response }: HttpContext) {
    try {
      console.log('📋 Get notes request received')
      
      const token = request.header('Authorization')?.replace('Bearer ', '')
      console.log('Token:', token ? 'Present' : 'Missing')
      
      if (!token) {
        return response.status(401).json({
          success: false,
          message: 'Access token required'
        })
      }

      // Verify token
      const decoded = jwtService.verifyToken(token)
      console.log('Decoded token:', decoded)

      // Connect to database
      await mongodbService.connect()
      console.log('✅ Database connected')

      // Get notes
      console.log('Fetching notes for user:', decoded.userId)
      const notes = await NoteModel.find({ userId: decoded.userId })
        .sort({ isPinned: -1, createdAt: -1 })

      console.log(`✅ Found ${notes.length} notes`)

      return response.json({
        success: true,
        data: notes
      })

    } catch (error: any) {
      console.error('❌ Get notes error:', error)
      console.error('Error stack:', error.stack)
      return response.status(500).json({
        success: false,
        message: 'Failed to fetch notes',
        error: error.message
      })
    }
  }

  async updateNote({ request, response, params }: HttpContext) {
    try {
      const token = request.header('Authorization')?.replace('Bearer ', '')
      if (!token) {
        return response.status(401).json({
          success: false,
          message: 'Access token required'
        })
      }

      const decoded = jwtService.verifyToken(token)
      const { title, content, category } = request.only(['title', 'content', 'category'])
      const noteId = params.id

      await mongodbService.connect()

      const note = await NoteModel.findOne({ _id: noteId, userId: decoded.userId })

      if (!note) {
        return response.status(404).json({
          success: false,
          message: 'Note not found'
        })
      }

      if (title !== undefined) note.title = title
      if (content !== undefined) note.content = content
      if (category !== undefined) note.category = category

      await note.save()

      return response.json({
        success: true,
        message: 'Note updated successfully',
        data: note
      })
    } catch (error: any) {
      console.error('Update note error:', error)
      return response.status(500).json({
        success: false,
        message: 'Failed to update note'
      })
    }
  }

  async deleteNote({ request, response, params }: HttpContext) {
    try {
      const token = request.header('Authorization')?.replace('Bearer ', '')
      if (!token) {
        return response.status(401).json({
          success: false,
          message: 'Access token required'
        })
      }

      const decoded = jwtService.verifyToken(token)
      const noteId = params.id

      await mongodbService.connect()

      const result = await NoteModel.findOneAndDelete({ _id: noteId, userId: decoded.userId })

      if (!result) {
        return response.status(404).json({
          success: false,
          message: 'Note not found'
        })
      }

      return response.json({
        success: true,
        message: 'Note deleted successfully'
      })
    } catch (error: any) {
      console.error('Delete note error:', error)
      return response.status(500).json({
        success: false,
        message: 'Failed to delete note'
      })
    }
  }

  async togglePinNote({ request, response, params }: HttpContext) {
    try {
      const token = request.header('Authorization')?.replace('Bearer ', '')
      if (!token) {
        return response.status(401).json({
          success: false,
          message: 'Access token required'
        })
      }

      const decoded = jwtService.verifyToken(token)
      const noteId = params.id

      await mongodbService.connect()

      const note = await NoteModel.findOne({ _id: noteId, userId: decoded.userId })

      if (!note) {
        return response.status(404).json({
          success: false,
          message: 'Note not found'
        })
      }

      note.isPinned = !note.isPinned
      await note.save()

      return response.json({
        success: true,
        message: `Note ${note.isPinned ? 'pinned' : 'unpinned'} successfully`,
        data: note
      })
    } catch (error: any) {
      console.error('Toggle pin error:', error)
      return response.status(500).json({
        success: false,
        message: 'Failed to toggle pin'
      })
    }
  }
}