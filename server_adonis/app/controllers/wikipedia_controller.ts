import type { HttpContext } from '@adonisjs/core/http'
import WikipediaService from '#services/wikipedia_service'
import axios from 'axios'

export default class WikipediaController {
  // GET /wikipedia/summary
  async getArticleSummary({ request, response }: HttpContext) {
    try {
      const { title = 'Technology' } = request.qs()
      
      console.log(`Wikipedia Controller: Getting summary for "${title}"`)
      
      const result = await WikipediaService.getArticleSummary(title)
      
      if (result.success) {
        console.log('Wikipedia Controller: Summary fetched successfully')
        return response.ok(result)
      } else {
        console.error('Wikipedia Controller: Failed to fetch summary:', result.message)
        return response.badRequest(result)
      }
    } catch (error: any) {
      console.error('Wikipedia Controller Error:', error.message)
      return response.status(500).json({
        success: false,
        message: 'Internal server error while fetching Wikipedia article',
        error: error.message
      })
    }
  }

  // GET /wikipedia/search
  async searchArticles({ request, response }: HttpContext) {
    try {
      const { query, limit = 10 } = request.qs()
      
      if (!query || query.trim() === '') {
        return response.badRequest({
          success: false,
          message: 'Query parameter is required and cannot be empty'
        })
      }

      console.log(`Wikipedia Controller: Searching for "${query}" with limit ${limit}`)
      
      const result = await WikipediaService.searchArticles(query.trim(), parseInt(limit))
      
      if (result.success) {
        console.log(`Wikipedia Controller: Search completed, found ${result.data?.results?.length || 0} results`)
        return response.ok(result)
      } else {
        console.error('Wikipedia Controller: Search failed:', result.message)
        return response.badRequest(result)
      }
    } catch (error: any) {
      console.error('Wikipedia Controller Search Error:', error.message)
      return response.status(500).json({
        success: false,
        message: 'Internal server error while searching Wikipedia articles',
        error: error.message
      })
    }
  }

  // GET /wikipedia/random
  async getRandomArticle({ response }: HttpContext) {
    try {
      console.log('Wikipedia Controller: Getting random article')
      
      const result = await WikipediaService.getRandomArticle()
      
      if (result.success) {
        console.log(`Wikipedia Controller: Random article fetched - "${result.data?.title || 'Unknown'}"`)
        return response.ok(result)
      } else {
        console.error('Wikipedia Controller: Failed to fetch random article:', result.message)
        return response.badRequest(result)
      }
    } catch (error: any) {
      console.error('Wikipedia Controller Random Error:', error.message)
      return response.status(500).json({
        success: false,
        message: 'Internal server error while fetching random Wikipedia article',
        error: error.message
      })
    }
  }

  // GET /wikipedia/media
  async getArticleMedia({ request, response }: HttpContext) {
    try {
      const { title } = request.qs()
      
      if (!title) {
        return response.badRequest({
          success: false,
          message: 'Title parameter is required'
        })
      }

      const mediaResponse = await axios.get(
        `https://en.wikipedia.org/api/rest_v1/page/media-list/${encodeURIComponent(title)}`
      )

      return response.ok({
        success: true,
        data: mediaResponse.data
      })
    } catch (error) {
      return response.badRequest({
        success: false,
        message: 'Failed to fetch Wikipedia media',
        error: error.message
      })
    }
  }

  // POST /wikipedia/save-to-note
  async saveToNote({ request, response }: HttpContext) {
    try {
      const { title, noteTitle, noteContent } = request.body()
      
      if (!title) {
        return response.badRequest({
          success: false,
          message: 'Wikipedia title is required'
        })
      }

      // Get Wikipedia content
      const wikipediaResponse = await axios.get(
        `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`
      )

      const wikipediaData = wikipediaResponse.data
      
      // Format content for note
      const formattedContent = `${noteContent || ''}\n\n--- Wikipedia: ${wikipediaData.title} ---\n${wikipediaData.extract}\n\nSource: ${wikipediaData.content_urls?.desktop?.page || ''}`

      return response.ok({
        success: true,
        data: {
          title: noteTitle || `Notes: ${wikipediaData.title}`,
          content: formattedContent,
          wikipedia: {
            title: wikipediaData.title,
            extract: wikipediaData.extract,
            url: wikipediaData.content_urls?.desktop?.page
          }
        }
      })
    } catch (error) {
      return response.badRequest({
        success: false,
        message: 'Failed to save Wikipedia content to note',
        error: error.message
      })
    }
  }
}