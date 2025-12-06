import type { HttpContext } from '@adonisjs/core/http'
import mongodbService from '#services/mongodb'
import { NoteModel } from '#models/note'

/**
 * Controller untuk Public Notes (All Access)
 * Endpoint ini dapat diakses tanpa authentication
 */
export default class PublicNotesController {
  
  /**
   * Get all public notes (read-only)
   * Endpoint: GET /public/notes
   * Access: All Access (no authentication required)
   */
  async getPublicNotes({ response }: HttpContext) {
    try {
      await mongodbService.connect()

      // Hanya ambil notes yang ditandai sebagai public
      const publicNotes = await NoteModel.find({ 
        isPublic: true 
      })
      .select('title content category createdAt author')
      .sort({ createdAt: -1 })
      .limit(50)

      return response.status(200).json({
        success: true,
        message: 'Public notes retrieved successfully',
        data: publicNotes,
        total: publicNotes.length
      })
    } catch (error: any) {
      console.error('Error fetching public notes:', error)
      return response.status(500).json({
        success: false,
        message: 'Failed to fetch public notes',
        error: error.message
      })
    }
  }

  /**
   * Get public note by ID (read-only)
   * Endpoint: GET /public/notes/:id
   * Access: All Access (no authentication required)
   */
  async getPublicNoteById({ params, response }: HttpContext) {
    try {
      await mongodbService.connect()

      const note = await NoteModel.findOne({ 
        _id: params.id,
        isPublic: true 
      }).select('title content category createdAt author')

      if (!note) {
        return response.status(404).json({
          success: false,
          message: 'Public note not found'
        })
      }

      return response.status(200).json({
        success: true,
        message: 'Public note retrieved successfully',
        data: note
      })
    } catch (error: any) {
      console.error('Error fetching public note:', error)
      return response.status(500).json({
        success: false,
        message: 'Failed to fetch public note',
        error: error.message
      })
    }
  }

  /**
   * Search public notes (read-only)
   * Endpoint: GET /public/notes/search?keyword=...
   * Access: All Access (no authentication required)
   */
  async searchPublicNotes({ request, response }: HttpContext) {
    try {
      await mongodbService.connect()

      const { keyword, category } = request.qs()

      let query: any = { isPublic: true }

      if (keyword) {
        query.$or = [
          { title: { $regex: keyword, $options: 'i' } },
          { content: { $regex: keyword, $options: 'i' } }
        ]
      }

      if (category) {
        query.category = category
      }

      const notes = await NoteModel.find(query)
        .select('title content category createdAt author')
        .sort({ createdAt: -1 })
        .limit(20)

      return response.status(200).json({
        success: true,
        message: 'Public notes search completed',
        data: notes,
        total: notes.length,
        searchParams: { keyword, category }
      })
    } catch (error: any) {
      console.error('Error searching public notes:', error)
      return response.status(500).json({
        success: false,
        message: 'Failed to search public notes',
        error: error.message
      })
    }
  }

  /**
   * Get public notes by category (read-only)
   * Endpoint: GET /public/notes/category/:category
   * Access: All Access (no authentication required)
   */
  async getPublicNotesByCategory({ params, response }: HttpContext) {
    try {
      await mongodbService.connect()

      const notes = await NoteModel.find({ 
        category: params.category,
        isPublic: true 
      })
      .select('title content category createdAt author')
      .sort({ createdAt: -1 })
      .limit(30)

      return response.status(200).json({
        success: true,
        message: `Public notes in category '${params.category}' retrieved successfully`,
        data: notes,
        total: notes.length,
        category: params.category
      })
    } catch (error: any) {
      console.error('Error fetching public notes by category:', error)
      return response.status(500).json({
        success: false,
        message: 'Failed to fetch public notes by category',
        error: error.message
      })
    }
  }
}