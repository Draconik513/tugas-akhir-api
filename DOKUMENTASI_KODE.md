# 📚 DOKUMENTASI KODE PROYEK WEB NOTEAPP

## 🏗️ ARSITEKTUR PROYEK

Proyek ini adalah aplikasi web **NoteApp** yang terdiri dari:
- **Frontend**: React.js dengan Vite
- **Backend**: AdonisJS dengan TypeScript
- **Database**: MongoDB Atlas
- **Authentication**: JWT (JSON Web Token)

---

## 🎯 FRONTEND (CLIENT)

### 📄 **File Utama Aplikasi**

#### **1. main.jsx**
```jsx
// Kode di bawah ini adalah entry point utama aplikasi React
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```
**Fungsi**: File ini adalah titik masuk utama aplikasi React yang merender komponen App ke dalam DOM.

#### **2. App.jsx**
```jsx
// Kode di bawah ini adalah komponen utama yang mengatur routing aplikasi
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Signup from './pages/SignUp';
import Login from './pages/Login';
import Home from './pages/Home';
import Notes from './pages/Notes';


function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/register' element={<Signup />} />
          <Route path='/login' element={<Login />} />
          <Route path='/home' element={<Home />} />
          <Route path='/notes' element={<Notes />} />

          <Route path='/' element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
```
**Fungsi**: Mengatur routing aplikasi dengan React Router, menghubungkan URL dengan komponen yang sesuai.

---

### 📱 **HALAMAN-HALAMAN (PAGES)**

#### **3. Home.jsx**
```jsx
// Kode di bawah ini adalah halaman dashboard utama aplikasi
const Home = () => {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({ totalNotes: 0, pinnedNotes: 0, categories: 0 });
  const [recentNotes, setRecentNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState('Jakarta');
  const navigate = useNavigate();

  // Fungsi untuk mengambil data dashboard
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await notesAPI.getAll();
      
      if (response.data.success) {
        const notes = response.data.data;
        const totalNotes = notes.length;
        const pinnedNotes = notes.filter(note => note.isPinned).length;
        const categories = [...new Set(notes.map(note => note.category))].length;
        
        setStats({ totalNotes, pinnedNotes, categories });
        setRecentNotes(notes.slice(0, 3));
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };
```
**Fungsi**: Halaman dashboard yang menampilkan statistik catatan, cuaca, quote harian, dan aksi cepat.

#### **4. Login.jsx**
```jsx
// Kode di bawah ini adalah halaman login pengguna
function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await authAPI.login({
        email: formData.email,
        password: formData.password
      });

      if (result.data.success) {
        localStorage.setItem('token', result.data.data.token);
        localStorage.setItem('user', JSON.stringify(result.data.data.user));
        navigate('/home');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };
```
**Fungsi**: Halaman untuk autentikasi pengguna dengan email dan password.

#### **5. SignUp.jsx**
```jsx
// Kode di bawah ini adalah halaman registrasi pengguna baru
function Signup() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await authAPI.register({
        name: formData.name,
        email: formData.email,
        password: formData.password
      });

      if (result.data.success) {
        localStorage.setItem('token', result.data.data.token);
        localStorage.setItem('user', JSON.stringify(result.data.data.user));
        alert('Registration successful!');
        navigate('/home');
      }
    } catch (err) {
      console.error('Registration error:', err);
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };
```
**Fungsi**: Halaman untuk mendaftarkan pengguna baru dengan nama, email, dan password.

#### **6. Notes.jsx**
```jsx
// Kode di bawah ini adalah halaman manajemen catatan
const Notes = () => {
  const [user, setUser] = useState(null);
  const [notes, setNotes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'General'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingNote) {
        await notesAPI.update(editingNote._id, formData);
        alert('Note updated!');
      } else {
        await notesAPI.create(formData);
        alert('Note created!');
      }
      setFormData({ title: '', content: '', category: 'General' });
      setShowForm(false);
      setEditingNote(null);
      fetchNotes();
    } catch (error) {
      console.error('Failed to save note:', error);
      alert('Failed to save note');
    }
  };
```
**Fungsi**: Halaman untuk membuat, mengedit, menghapus, dan mengelola catatan pengguna.

---

### 🔧 **SERVICES (LAYANAN)**

#### **7. api.js**
```javascript
// Kode di bawah ini adalah konfigurasi API untuk komunikasi dengan backend
const API_BASE_URL = 'http://localhost:3333';

// Public API service (no authentication required)
export const publicAPI = {
  getWeather: (city = 'Jakarta') => {
    return axios.get(`${API_BASE_URL}/api/weather`, {
      params: { city }
    });
  },
  
  getWeatherForecast: (city = 'Jakarta') => {
    return axios.get(`${API_BASE_URL}/api/weather-forecast`, {
      params: { city }
    });
  }
};

// Service untuk internal API (dengan authentication)
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Request interceptor untuk menambahkan token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export const authAPI = {
  login: (credentials) => api.post('/login', credentials),
  register: (userData) => api.post('/register', userData),
  getProfile: () => api.get('/profile'),
};

export const notesAPI = {
  getAll: () => api.get('/notes'),
  create: (noteData) => api.post('/notes', noteData),
  update: (id, noteData) => api.put(`/notes/${id}`, noteData),
  delete: (id) => api.delete(`/notes/${id}`),
  togglePin: (id) => api.patch(`/notes/${id}/pin`),
};
```
**Fungsi**: Mengatur komunikasi HTTP dengan backend, termasuk autentikasi dan manajemen token.

#### **8. auth.js**
```javascript
// Kode di bawah ini adalah utility functions untuk autentikasi
export const authService = {
  // Get user from localStorage
  getUser: () => {
    const userData = localStorage.getItem('user')
    return userData ? JSON.parse(userData) : null
  },

  // Get token from localStorage
  getToken: () => {
    return localStorage.getItem('token')
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    const token = localStorage.getItem('token')
    const user = localStorage.getItem('user')
    return !!(token && user)
  },

  // Save user and token to localStorage
  saveAuth: (token, user) => {
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
  },

  // Clear auth data
  clearAuth: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }
}
```
**Fungsi**: Utility functions untuk mengelola autentikasi pengguna di localStorage.

---

### 🧩 **KOMPONEN-KOMPONEN**

#### **9. AuthForm.jsx**
```jsx
// Kode di bawah ini adalah komponen form untuk login dan registrasi
const AuthForm = ({ 
  isLogin, 
  formData, 
  loading, 
  onSubmit, 
  onInputChange 
}) => {
  return (
    <div className="d-flex justify-content-center align-items-center bg-secondary vh-100">
      <div className="bg-white p-4 rounded w-100" style={{ maxWidth: '400px' }}>
        <h2>{isLogin ? 'Login' : 'Register'}</h2>
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                <strong>Name</strong>
              </label>
              <input
                type="text"
                placeholder="Enter Name"
                className="form-control"
                name="name"
                value={formData.name || ''}
                onChange={handleChange}
                required
              />
            </div>
          )}
          
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              <strong>Email</strong>
            </label>
            <input
              type="email"
              placeholder="Enter Email"
              className="form-control"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              <strong>Password</strong>
            </label>
            <input
              type="password"
              placeholder="Enter Password"
              className="form-control"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
        </form>
      </div>
    </div>
  );
};
```
**Fungsi**: Komponen form yang dapat digunakan untuk login dan registrasi dengan tampilan yang konsisten.

#### **10. Header.jsx**
```jsx
// Kode di bawah ini adalah komponen header navigasi
const Header = ({ user, onLogout, showHome = true, showNotes = true }) => {
  const navigate = useNavigate();

  return (
    <header className="bg-dark text-white shadow-sm">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center py-3">
          <div className="d-flex align-items-center">
            <h4 className="mb-0">📒 NoteApp</h4>
            {user && (
              <span className="ms-3 text-muted">Welcome, {user.name}</span>
            )}
          </div>
          
          <div className="d-flex gap-2">
            {showHome && (
              <button 
                className="btn btn-outline-light btn-sm"
                onClick={() => navigate('/home')}
              >
                🏠 Home
              </button>
            )}
            {showNotes && (
              <button 
                className="btn btn-outline-light btn-sm"
                onClick={() => navigate('/notes')}
              >
                📝 Notes
              </button>
            )}
            {user && (
              <button 
                className="btn btn-outline-warning btn-sm"
                onClick={onLogout}
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
```
**Fungsi**: Komponen header dengan navigasi dan informasi pengguna yang sedang login.

#### **11. NoteForm.jsx**
```jsx
// Kode di bawah ini adalah komponen form untuk membuat dan mengedit catatan
const NoteForm = ({ 
  formData, 
  editingNote, 
  onSubmit, 
  onCancel,
  onFormDataChange 
}) => {
  return (
    <div className="card mb-4">
      <div className="card-header">
        <h5>{editingNote ? "Edit Note" : "Create New Note"}</h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Title</label>
            <input 
              type="text" 
              className="form-control" 
              name="title"
              value={formData.title}
              onChange={handleChange}
              required 
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Category</label>
            <select 
              className="form-control" 
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="General">General</option>
              <option value="Work">Work</option>
              <option value="Personal">Personal</option>
              <option value="Ideas">Ideas</option>
              <option value="Study">Study</option>
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Content</label>
            <textarea 
              className="form-control" 
              rows="4" 
              name="content"
              value={formData.content}
              onChange={handleChange}
              required 
            />
          </div>
        </form>
      </div>
    </div>
  );
};
```
**Fungsi**: Komponen form untuk membuat catatan baru atau mengedit catatan yang sudah ada.

#### **12. NotesGrid.jsx**
```jsx
// Kode di bawah ini adalah komponen grid untuk menampilkan daftar catatan
const NotesGrid = ({ notes, onEdit, onDelete, onTogglePin }) => {
  if (notes.length === 0) {
    return (
      <div className="col-12 text-center py-5">
        <h4>No notes yet</h4>
        <p>Create your first note by clicking "New Note"</p>
      </div>
    );
  }

  return (
    <div className="row">
      {notes.map((note) => (
        <div key={note._id} className="col-md-6 col-lg-4 mb-3">
          <NoteCard 
            note={note}
            onEdit={onEdit}
            onDelete={onDelete}
            onTogglePin={onTogglePin}
          />
        </div>
      ))}
    </div>
  );
};
```
**Fungsi**: Komponen untuk menampilkan catatan dalam bentuk grid layout yang responsif.

#### **13. NoteCard.jsx**
```jsx
// Kode di bawah ini adalah komponen kartu untuk menampilkan satu catatan
const NoteCard = ({ note, onEdit, onDelete, onTogglePin }) => {
  return (
    <div className={`card h-100 shadow-sm ${note.isPinned ? 'border-warning' : ''}`}>
      <div className="card-header d-flex justify-content-between align-items-center py-2">
        <span className="badge bg-secondary">{note.category}</span>
        <div>
          <button 
            className="btn btn-sm btn-outline-warning me-1" 
            onClick={() => onTogglePin(note._id)}
            title={note.isPinned ? "Unpin" : "Pin"}
          >
            {note.isPinned ? "📌" : "📍"}
          </button>
          <button 
            className="btn btn-sm btn-outline-primary me-1" 
            onClick={() => onEdit(note)}
          >
            ✏️
          </button>
          <button 
            className="btn btn-sm btn-outline-danger" 
            onClick={() => onDelete(note._id)}
          >
            🗑️
          </button>
        </div>
      </div>
      <div className="card-body">
        <h6 className="card-title fw-bold">{note.title}</h6>
        <p 
          className="card-text text-muted" 
          style={{ 
            whiteSpace: 'pre-wrap', 
            maxHeight: '120px', 
            overflow: 'hidden',
            fontSize: '0.9rem'
          }}
        >
          {note.content}
        </p>
      </div>
      <div className="card-footer bg-transparent">
        <small className="text-muted">
          Created: {new Date(note.createdAt).toLocaleDateString()}
        </small>
      </div>
    </div>
  );
};
```
**Fungsi**: Komponen kartu individual untuk menampilkan satu catatan dengan aksi edit, delete, dan pin.

#### **14. WeatherWidget.jsx**
```jsx
// Kode di bawah ini adalah komponen widget cuaca dengan forecast 5 hari
const WeatherWidget = ({ city = 'Jakarta' }) => {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForecast, setShowForecast] = useState(false);

  const fetchWeatherData = async () => {
    try {
      setLoading(true);
      const [weatherRes, forecastRes] = await Promise.all([
        publicAPI.getWeather(city),
        publicAPI.getWeatherForecast(city)
      ]);
      
      if (weatherRes.data.success) {
        setWeather(weatherRes.data.data);
      }
      
      if (forecastRes.data.success) {
        setForecast(forecastRes.data.data.slice(0, 5));
      }
      
      setError(null);
    } catch (err) {
      setError('Failed to load weather data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow-sm h-100">
      <div className="card-header bg-info text-white d-flex justify-content-between align-items-center">
        <h6 className="mb-0">🌤️ Weather</h6>
        <div className="d-flex gap-2">
          <button 
            className="btn btn-sm btn-light weather-toggle-btn"
            onClick={() => setShowForecast(!showForecast)}
          >
            {showForecast ? '📊 Hide' : '📈 Forecast'}
          </button>
          <button 
            className="btn btn-sm btn-light weather-toggle-btn"
            onClick={fetchWeatherData}
          >
            🔄
          </button>
        </div>
      </div>
      <div className="card-body text-center">
        <div className="d-flex justify-content-center mb-3">
          <img 
            src={getWeatherIcon(weather.icon)} 
            alt={weather.description}
            width="80"
            height="80"
          />
        </div>
        
        <h3 className="mb-2">{weather.temperature}°C</h3>
        <p className="text-muted mb-2">{weather.description}</p>
      </div>
    </div>
  );
};
```
**Fungsi**: Widget cuaca yang menampilkan informasi cuaca saat ini dan forecast 5 hari ke depan.



---

## 🔧 BACKEND (SERVER ADONIS)

### 🛣️ **ROUTING**

#### **16. routes.ts**
```typescript
// Kode di bawah ini adalah konfigurasi routing backend
import router from '@adonisjs/core/services/router'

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
```
**Fungsi**: Mengatur semua endpoint API untuk autentikasi, manajemen catatan, dan integrasi API eksternal.

---

### 🎮 **CONTROLLERS**

#### **17. auth_controller.ts**
```typescript
// Kode di bawah ini adalah controller untuk autentikasi pengguna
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

      // Generate JWT token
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
          token: token,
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
      await mongodbService.connect()

      const { email, password } = request.only(['email', 'password'])

      // Find employee by email
      const employee = await EmployeeModel.findOne({ email })

      if (!employee) {
        return response.status(400).json({
          success: false,
          message: 'Invalid email or password',
        })
      }

      // Verify password
      const isValidPassword = await (employee as any).verifyPassword(password)

      if (!isValidPassword) {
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
      console.error('Login error:', error)
      return response.status(500).json({
        success: false,
        message: 'Internal server error during login',
        error: error.message,
      })
    }
  }
}
```
**Fungsi**: Controller untuk menangani registrasi dan login pengguna dengan validasi dan JWT token generation.

#### **18. note_controller.ts**
```typescript
// Kode di bawah ini adalah controller untuk manajemen catatan
export default class NotesController {
  async createNote({ request, response }: HttpContext) {
    try {
      const token = request.header('Authorization')?.replace('Bearer ', '')
      
      if (!token) {
        return response.status(401).json({
          success: false,
          message: 'Access token required'
        })
      }

      // Verify token
      const decoded = jwtService.verifyToken(token)

      const { title, content, category } = request.only(['title', 'content', 'category'])

      // Connect to database
      await mongodbService.connect()

      // Validate user exists
      const user = await EmployeeModel.findById(decoded.userId)
      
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

      await note.save()

      return response.status(201).json({
        success: true,
        message: 'Note created successfully',
        data: note
      })

    } catch (error: any) {
      console.error('Create note error:', error)
      return response.status(500).json({
        success: false,
        message: 'Failed to create note',
        error: error.message
      })
    }
  }

  async getNotes({ request, response }: HttpContext) {
    try {
      const token = request.header('Authorization')?.replace('Bearer ', '')
      
      if (!token) {
        return response.status(401).json({
          success: false,
          message: 'Access token required'
        })
      }

      // Verify token
      const decoded = jwtService.verifyToken(token)

      // Connect to database
      await mongodbService.connect()

      // Get notes
      const notes = await NoteModel.find({ userId: decoded.userId })
        .sort({ isPinned: -1, createdAt: -1 })

      return response.json({
        success: true,
        data: notes
      })

    } catch (error: any) {
      console.error('Get notes error:', error)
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
```
**Fungsi**: Controller untuk menangani semua operasi CRUD (Create, Read, Update, Delete) pada catatan pengguna.

---

### 🔐 **KONFIGURASI ENVIRONMENT**

#### **19. .env**
```env
# Kode di bawah ini adalah konfigurasi environment variables
PORT=3333
HOST=0.0.0.0
NODE_ENV=development
APP_KEY=sGONiaYzxEZZHO9qPrglxcgS7T9BQu5k
LOG_LEVEL=info
JWT_SECRET=note-app-jwt-secret-key-2024

# MongoDB Atlas
MONGODB_URI=mongodb+srv://abenk223jr_db_user:mursyid513%40@cluster0.dfjcoqf.mongodb.net/noteapp?retryWrites=true&w=majority&appName=Cluster0

# Public API Keys
WEATHER_API_KEY=f79c0cab6456778c157b37d130bb5a1b
```
**Fungsi**: File konfigurasi yang berisi variabel environment untuk database, API keys, dan pengaturan aplikasi.

---

## 🔄 **ALUR KERJA APLIKASI**

### **1. Proses Autentikasi:**
1. Pengguna mengakses halaman login/register
2. Form mengirim data ke backend melalui `authAPI`
3. Backend memvalidasi data dan membuat JWT token
4. Token disimpan di localStorage
5. Pengguna diarahkan ke dashboard

### **2. Manajemen Catatan:**
1. Pengguna membuat/edit catatan melalui `NoteForm`
2. Data dikirim ke backend dengan token autentikasi
3. Backend memvalidasi token dan menyimpan ke MongoDB
4. Frontend memperbarui tampilan dengan data terbaru

### **3. Integrasi API Eksternal:**
1. Widget cuaca dan quote mengambil data dari API eksternal
2. Backend bertindak sebagai proxy untuk API keys
3. Data ditampilkan secara real-time di dashboard

### **4. Keamanan:**
- Semua endpoint catatan dilindungi dengan JWT authentication
- Token diverifikasi di setiap request
- Password di-hash sebelum disimpan ke database

---

## 🎨 **TEKNOLOGI YANG DIGUNAKAN**

### **Frontend:**
- **React.js** - Library UI
- **React Router** - Routing
- **Axios** - HTTP Client
- **Bootstrap** - CSS Framework
- **Vite** - Build Tool

### **Backend:**
- **AdonisJS** - Node.js Framework
- **TypeScript** - Programming Language
- **MongoDB** - Database
- **JWT** - Authentication
- **Mongoose** - ODM

### **External APIs:**
- **OpenWeatherMap** - Data cuaca
- **Wikipedia API** - Konten ensiklopedia

---

## 📱 **FITUR UTAMA**

1. **Autentikasi Pengguna** - Login/Register dengan JWT
2. **Manajemen Catatan** - CRUD operations dengan kategori
3. **Pin/Unpin Notes** - Fitur untuk menyematkan catatan penting
4. **Dashboard** - Statistik dan overview catatan
5. **Widget Cuaca** - Informasi cuaca real-time dengan forecast
6. **Wikipedia Integration** - Pencarian dan integrasi konten Wikipedia
7. **Responsive Design** - Tampilan yang adaptif di semua device

---

## 🚀 **CARA MENJALANKAN APLIKASI**

### **Backend:**
```bash
cd server_adonis
npm install
npm run dev
```

### **Frontend:**
```bash
cd client
npm install
npm run dev
```

Aplikasi akan berjalan di:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3333

---

*Dokumentasi ini mencakup semua kode penting dalam proyek NoteApp Anda. Setiap file memiliki fungsi spesifik dalam membangun aplikasi web yang lengkap dan fungsional.*