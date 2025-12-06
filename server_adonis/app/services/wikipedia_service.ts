import axios from 'axios'

class WikipediaService {
  private baseURL = 'https://en.wikipedia.org/api/rest_v1'
  private apiURL = 'https://en.wikipedia.org/w/api.php'
  
  private getHeaders() {
    return {
      'User-Agent': 'NoteApp/1.0 (https://example.com/contact) Educational Project',
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    }
  }

  // Method 1: Get Article Summary (Paling berguna untuk Notes App)
  async getArticleSummary(title: string) {
    try {
      console.log(`Fetching Wikipedia summary for: ${title}`)
      
      const response = await axios.get(`${this.baseURL}/page/summary/${encodeURIComponent(title)}`, {
        headers: this.getHeaders(),
        timeout: 10000
      })
      
      console.log('Wikipedia API response received successfully')
      
      return {
        success: true,
        data: {
          title: response.data.title,
          description: response.data.description || '',
          extract: response.data.extract || '',
          thumbnail: response.data.thumbnail?.source || null,
          url: response.data.content_urls?.desktop?.page || null,
          pageId: response.data.pageid
        }
      }
    } catch (error: any) {
      console.error('Wikipedia API Error:', error.message)
      
      // Fallback ke API alternatif jika REST API gagal
      try {
        console.log('Trying fallback API...')
        return await this.getArticleSummaryFallback(title)
      } catch (fallbackError: any) {
        console.error('Fallback API also failed:', fallbackError.message)
        return { 
          success: false, 
          message: 'Article not found or failed to fetch from both APIs', 
          error: error.message 
        }
      }
    }
  }
  
  // Fallback method menggunakan MediaWiki API
  private async getArticleSummaryFallback(title: string) {
    const response = await axios.get(this.apiURL, {
      params: {
        action: 'query',
        format: 'json',
        titles: title,
        prop: 'extracts|pageimages|info',
        exintro: true,
        explaintext: true,
        exsectionformat: 'plain',
        piprop: 'original',
        inprop: 'url'
      },
      headers: this.getHeaders(),
      timeout: 10000
    })
    
    const pages = response.data.query.pages
    const pageId = Object.keys(pages)[0]
    const page = pages[pageId]
    
    if (pageId === '-1') {
      throw new Error('Article not found')
    }
    
    return {
      success: true,
      data: {
        title: page.title,
        description: page.extract ? page.extract.substring(0, 200) + '...' : '',
        extract: page.extract || '',
        thumbnail: page.original?.source || null,
        url: page.fullurl || `https://en.wikipedia.org/wiki/${encodeURIComponent(title)}`,
        pageId: pageId
      }
    }
  }

  // Method 2: Search Articles (Untuk mencari topik)
  async searchArticles(query: string, limit = 10) {
    try {
      console.log(`Searching Wikipedia for: ${query}`)
      
      const response = await axios.get(this.apiURL, {
        params: {
          action: 'opensearch',
          search: query,
          limit: limit,
          format: 'json',
          redirects: 'resolve'
        },
        headers: this.getHeaders(),
        timeout: 10000
      })
      
      const [, titles, descriptions, urls] = response.data
      const results = titles.map((title: string, index: number) => ({
        title,
        description: descriptions[index] || '',
        url: urls[index] || `https://en.wikipedia.org/wiki/${encodeURIComponent(title)}`,
        snippet: descriptions[index] || ''
      }))
      
      console.log(`Found ${results.length} search results`)
      
      return { success: true, data: { results, count: results.length } }
    } catch (error: any) {
      console.error('Wikipedia search error:', error.message)
      return { 
        success: false, 
        message: 'Failed to search articles', 
        error: error.message 
      }
    }
  }

  // Method 3: Get Random Article (Untuk inspirasi)
  async getRandomArticle() {
    try {
      console.log('Fetching random Wikipedia article...')
      
      const response = await axios.get(`${this.baseURL}/page/random/summary`, {
        headers: this.getHeaders(),
        timeout: 10000
      })
      
      console.log('Random article fetched successfully')
      
      return {
        success: true,
        data: {
          title: response.data.title,
          description: response.data.description || '',
          extract: response.data.extract || '',
          thumbnail: response.data.thumbnail?.source || null,
          url: response.data.content_urls?.desktop?.page || null,
          pageId: response.data.pageid
        }
      }
    } catch (error: any) {
      console.error('Random article API Error:', error.message)
      
      // Fallback ke random article menggunakan MediaWiki API
      try {
        console.log('Trying random article fallback...')
        return await this.getRandomArticleFallback()
      } catch (fallbackError: any) {
        console.error('Random article fallback failed:', fallbackError.message)
        return { 
          success: false, 
          message: 'Failed to fetch random article from both APIs', 
          error: error.message 
        }
      }
    }
  }
  
  // Fallback untuk random article
  private async getRandomArticleFallback() {
    // Get random article title first
    const randomResponse = await axios.get(this.apiURL, {
      params: {
        action: 'query',
        format: 'json',
        list: 'random',
        rnnamespace: 0,
        rnlimit: 1
      },
      headers: this.getHeaders(),
      timeout: 10000
    })
    
    const randomTitle = randomResponse.data.query.random[0].title
    
    // Get article content
    return await this.getArticleSummaryFallback(randomTitle)
  }

  // Method 4: Get Article Media (Untuk mendapatkan gambar/media dari artikel)
  async getArticleMedia(title: string) {
    try {
      const response = await axios.get(`${this.baseURL}/page/media-list/${encodeURIComponent(title)}`, {
        headers: {
          'Api-User-Agent': 'NoteApp/1.0 (Educational Project)'
        }
      })
      
      const images = response.data.items
        .filter((item: any) => item.type === 'image')
        .slice(0, 10)
        .map((item: any) => ({
          title: item.title,
          url: item.srcset?.[0]?.src || null
        }))
      
      return { success: true, data: images }
    } catch (error: any) {
      return { success: false, message: 'Failed to fetch article media', error: error.message }
    }
  }
}

export default new WikipediaService()
