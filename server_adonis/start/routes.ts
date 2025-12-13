// start/routes.ts
import router from '@adonisjs/core/services/router'

const AuthController = () => import('#controllers/auth_controller')
const NotesController = () => import('#controllers/note_controller')
const PublicNotesController = () => import('#controllers/public_notes_controller')

const ExternalApiController = () => import('#controllers/external_api_controller')
const WikipediaController = () => import('#controllers/wikipedia_controller')
const SwaggerController = () => import('#controllers/swagger_controller')

// Public routes
router.get('/', async () => {
  return {
    message: 'Note App API - AdonisJS',
    version: '1.0',
    description: 'Simple note taking application',
    endpoints: {
      auth: {
        register: 'POST /register',
        login: 'POST /login',
        profile: 'GET /profile'
      },
      notes: {
        create: 'POST /notes',
        list: 'GET /notes',
        update: 'PUT /notes/:id',
        delete: 'DELETE /notes/:id',
        togglePin: 'PATCH /notes/:id/pin'
      },
      weather: {
        current: 'GET /api/weather?city=<city_name>',
        forecast: 'GET /api/weather-forecast?city=<city_name>'
      },
      wikipedia: {
        summary: 'GET /wikipedia/summary?title=<article_title>',
        search: 'GET /wikipedia/search?query=<search_query>',
        random: 'GET /wikipedia/random',
        media: 'GET /wikipedia/media?title=<article_title>'
      }
    }
  }
})

// Auth routes
router.post('/register', [AuthController, 'register'])
router.post('/login', [AuthController, 'login'])
router.get('/profile', [AuthController, 'getUserProfile'])

// Notes routes
router.post('/notes', [NotesController, 'createNote'])
router.get('/notes', [NotesController, 'getNotes'])
router.put('/notes/:id', [NotesController, 'updateNote'])
router.delete('/notes/:id', [NotesController, 'deleteNote'])
router.patch('/notes/:id/pin', [NotesController, 'togglePinNote'])

// Weather API routes (no authentication required)
router.get('/api/weather', [ExternalApiController, 'getWeather'])
router.get('/api/weather-forecast', [ExternalApiController, 'getWeatherForecast'])

// Public Notes routes (All Access - no authentication required)
router.get('/public/notes', [PublicNotesController, 'getPublicNotes'])
router.get('/public/notes/search', [PublicNotesController, 'searchPublicNotes'])
router.get('/public/notes/category/:category', [PublicNotesController, 'getPublicNotesByCategory'])
router.get('/public/notes/:id', [PublicNotesController, 'getPublicNoteById'])

// Wikipedia routes (no authentication required)
router.get('/wikipedia/summary', [WikipediaController, 'getArticleSummary'])
router.get('/wikipedia/search', [WikipediaController, 'searchArticles'])
router.get('/wikipedia/random', [WikipediaController, 'getRandomArticle'])
router.get('/wikipedia/media', [WikipediaController, 'getArticleMedia'])

// Swagger API Documentation routes
router.get('/api-docs', [SwaggerController, 'docs'])
router.get('/api-docs.json', [SwaggerController, 'json'])