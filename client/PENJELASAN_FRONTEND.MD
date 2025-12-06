# 📱 PENJELASAN FRONTEND - APLIKASI NOTES

## 📋 Daftar Isi
1. [Gambaran Umum](#gambaran-umum)
2. [Teknologi yang Digunakan](#teknologi-yang-digunakan)
3. [Struktur Folder](#struktur-folder)
4. [Penjelasan File Utama](#penjelasan-file-utama)
5. [Alur Kerja Aplikasi](#alur-kerja-aplikasi)
6. [Fitur-Fitur Aplikasi](#fitur-fitur-aplikasi)
7. [Cara Menjalankan](#cara-menjalankan)

---

## 🎯 Gambaran Umum

Aplikasi ini adalah **Aplikasi Catatan (Notes App)** berbasis web yang memungkinkan pengguna untuk:
- Mendaftar akun baru (Register)
- Masuk ke akun (Login)
- Membuat, mengedit, dan menghapus catatan
- Menyematkan catatan penting (Pin Notes)
- Mengkategorikan catatan
- Melihat dashboard statistik catatan

Frontend dibangun menggunakan **React.js** dengan **Vite** sebagai build tool, dan **Bootstrap** untuk tampilan antarmuka.

---

## 🛠️ Teknologi yang Digunakan

### Framework & Library Utama:
- **React 19.1.1** - Library JavaScript untuk membangun antarmuka pengguna
- **Vite 7.1.7** - Build tool yang cepat untuk development
- **React Router DOM 7.9.4** - Untuk navigasi antar halaman
- **Axios 1.12.2** - Untuk komunikasi dengan backend (HTTP requests)
- **Bootstrap 5.3.8** - Framework CSS untuk styling

### Tools Development:
- **ESLint** - Untuk menjaga kualitas kode
- **Vite Plugin React** - Plugin untuk mendukung React di Vite

---

## 📁 Struktur Folder

```
client/
├── public/                 # File statis publik
│   └── vite.svg           # Logo Vite
├── src/                   # Kode sumber aplikasi
│   ├── assets/            # Aset seperti gambar
│   │   └── react.svg      # Logo React
│   ├── App.jsx            # Komponen utama & routing
│   ├── Login.jsx          # Halaman login
│   ├── Signup.jsx         # Halaman registrasi
│   ├── Home.jsx           # Halaman dashboard
│   ├── Notes.jsx          # Halaman kelola catatan
│   ├── main.jsx           # Entry point aplikasi
│   └── index.css          # Style global
├── index.html             # File HTML utama
├── package.json           # Daftar dependencies
└── vite.config.js         # Konfigurasi Vite
```

---

## 📄 Penjelasan File Utama

### 1. **main.jsx** - Pintu Masuk Aplikasi
File ini adalah titik awal aplikasi React. Di sini:
- React di-render ke dalam elemen HTML dengan id `root`
- Komponen `App` dipanggil sebagai komponen utama
- CSS global (index.css) diimpor

```javascript
// Struktur sederhana:
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

---

### 2. **App.jsx** - Pengatur Rute (Router)

File ini mengatur **navigasi** antar halaman menggunakan React Router.

#### Rute yang Tersedia:
| Rute | Komponen | Fungsi |
|------|----------|--------|
| `/` | Home | Halaman dashboard (default) |
| `/register` | Signup | Halaman pendaftaran |
| `/login` | Login | Halaman masuk |
| `/home` | Home | Halaman dashboard |
| `/notes` | Notes | Halaman kelola catatan |

#### Cara Kerja:
```javascript
<BrowserRouter>
  <Routes>
    <Route path='/register' element={<Signup/>} />
    <Route path='/login' element={<Login/>} />
    <Route path='/home' element={<Home/>} />
    <Route path='/notes' element={<Notes/>} />
    <Route path='/' element={<Home/>} />
  </Routes>
</BrowserRouter>
```

- `BrowserRouter` membungkus semua rute
- `Routes` berisi daftar rute
- `Route` mendefinisikan path dan komponen yang ditampilkan

---

### 3. **Signup.jsx** - Halaman Pendaftaran

Halaman ini memungkinkan pengguna baru untuk mendaftar.

#### Fitur:
- ✅ Form input: Nama, Email, Password
- ✅ Validasi form (required fields)
- ✅ Kirim data ke backend via API
- ✅ Simpan token & data user ke localStorage
- ✅ Redirect ke halaman Notes setelah berhasil
- ✅ Tampilkan pesan error jika gagal

#### State yang Digunakan:
```javascript
const [name, setName] = useState("")        // Menyimpan nama
const [email, setEmail] = useState("")      // Menyimpan email
const [password, setPassword] = useState("") // Menyimpan password
const [loading, setLoading] = useState(false) // Status loading
```

#### Alur Proses:
1. User mengisi form (nama, email, password)
2. User klik tombol "Register"
3. Data dikirim ke `http://localhost:3333/register` via POST
4. Jika berhasil:
   - Token disimpan ke `localStorage`
   - Data user disimpan ke `localStorage`
   - Redirect ke halaman `/notes`
5. Jika gagal:
   - Tampilkan pesan error

#### Contoh Request ke Backend:
```javascript
const result = await axios.post("http://localhost:3333/register", {
  name,
  email,
  password,
})
```

---

### 4. **Login.jsx** - Halaman Masuk

Halaman untuk pengguna yang sudah terdaftar untuk masuk.

#### Fitur:
- ✅ Form input: Email, Password
- ✅ Validasi form
- ✅ Kirim data ke backend
- ✅ Simpan token & data user
- ✅ Redirect ke halaman Notes
- ✅ Link ke halaman Register

#### State yang Digunakan:
```javascript
const [email, setEmail] = useState("")
const [password, setPassword] = useState("")
const [loading, setLoading] = useState(false)
```

#### Alur Proses:
1. User mengisi email & password
2. Klik tombol "Login"
3. Data dikirim ke `http://localhost:3333/login`
4. Jika berhasil:
   - Token disimpan
   - Redirect ke `/notes`
5. Jika gagal:
   - Tampilkan error

#### Penyimpanan Data:
```javascript
localStorage.setItem("token", result.data.data.token)
localStorage.setItem("user", JSON.stringify(result.data.data.user))
```

---

### 5. **Home.jsx** - Halaman Dashboard

Halaman dashboard yang menampilkan statistik dan ringkasan catatan.

#### Fitur:
- 📊 **Statistik Catatan**:
  - Total catatan
  - Catatan yang disematkan
  - Jumlah kategori
- 📋 **Catatan Terbaru** (5 catatan terakhir)
- 🏷️ **Daftar Kategori** dengan jumlah catatan
- ⚡ **Quick Actions** (tombol cepat)
- 👤 **Profil Pengguna**

#### State yang Digunakan:
```javascript
const [user, setUser] = useState(null)           // Data user
const [stats, setStats] = useState({             // Statistik
  totalNotes: 0,
  pinnedNotes: 0,
  categories: {}
})
const [recentNotes, setRecentNotes] = useState([]) // 5 catatan terbaru
const [loading, setLoading] = useState(true)      // Status loading
```

#### Alur Kerja:
1. **Cek Autentikasi**:
   - Ambil token & user dari localStorage
   - Jika tidak ada, redirect ke `/login`

2. **Ambil Data Catatan**:
   ```javascript
   const response = await axios.get('http://localhost:3333/notes', {
     headers: {
       Authorization: `Bearer ${token}`
     }
   })
   ```

3. **Hitung Statistik**:
   - Total catatan
   - Catatan yang di-pin
   - Kategori dan jumlahnya

4. **Tampilkan Dashboard**:
   - Card statistik dengan warna berbeda
   - List catatan terbaru
   - Kategori dengan badge warna
   - Profil user

#### Komponen Visual:
- **Card Statistik**: Menampilkan angka dengan icon emoji
- **Recent Notes**: List 5 catatan terbaru dengan preview
- **Categories**: Badge kategori dengan jumlah
- **Quick Actions**: Tombol untuk aksi cepat
- **User Profile**: Avatar dan info user

---

### 6. **Notes.jsx** - Halaman Kelola Catatan

Halaman utama untuk mengelola semua catatan.

#### Fitur Lengkap:
- ✅ **Lihat semua catatan** dalam bentuk grid card
- ✅ **Buat catatan baru** dengan form
- ✅ **Edit catatan** yang sudah ada
- ✅ **Hapus catatan** dengan konfirmasi
- ✅ **Pin/Unpin catatan** untuk menyematkan catatan penting
- ✅ **Kategorisasi** (General, Work, Personal, Ideas, Study)
- ✅ **Tampilan card** yang responsif

#### State yang Digunakan:
```javascript
const [user, setUser] = useState(null)
const [notes, setNotes] = useState([])           // Semua catatan
const [loading, setLoading] = useState(false)
const [showForm, setShowForm] = useState(false)  // Tampil/sembunyikan form
const [editingNote, setEditingNote] = useState(null) // Catatan yang sedang diedit
const [formData, setFormData] = useState({       // Data form
  title: "",
  content: "",
  category: "General"
})
```

#### Fungsi-Fungsi Utama:

##### 1. **fetchNotes()** - Ambil Semua Catatan
```javascript
const fetchNotes = async () => {
  const response = await axios.get("http://localhost:3333/notes", {
    headers: { Authorization: `Bearer ${token}` }
  })
  setNotes(response.data.data)
}
```

##### 2. **handleSubmit()** - Simpan Catatan (Buat/Edit)
```javascript
const handleSubmit = async (e) => {
  e.preventDefault()
  
  if (editingNote) {
    // Update catatan yang ada
    await axios.put(`http://localhost:3333/notes/${editingNote._id}`, formData, {
      headers: { Authorization: `Bearer ${token}` }
    })
  } else {
    // Buat catatan baru
    await axios.post("http://localhost:3333/notes", formData, {
      headers: { Authorization: `Bearer ${token}` }
    })
  }
  
  // Reset form dan refresh data
  setFormData({ title: "", content: "", category: "General" })
  setShowForm(false)
  setEditingNote(null)
  fetchNotes()
}
```

##### 3. **handleEdit()** - Siapkan Form untuk Edit
```javascript
const handleEdit = (note) => {
  setEditingNote(note)
  setFormData({
    title: note.title,
    content: note.content,
    category: note.category
  })
  setShowForm(true)
}
```

##### 4. **handleDelete()** - Hapus Catatan
```javascript
const handleDelete = async (noteId) => {
  if (window.confirm("Are you sure?")) {
    await axios.delete(`http://localhost:3333/notes/${noteId}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    fetchNotes()
  }
}
```

##### 5. **handleTogglePin()** - Pin/Unpin Catatan
```javascript
const handleTogglePin = async (noteId) => {
  await axios.patch(`http://localhost:3333/notes/${noteId}/pin`, {}, {
    headers: { Authorization: `Bearer ${token}` }
  })
  fetchNotes()
}
```

#### Tampilan Card Catatan:
Setiap catatan ditampilkan dalam card dengan:
- **Header**: Badge kategori + tombol aksi (Pin, Edit, Delete)
- **Body**: Judul dan isi catatan (max 150px tinggi)
- **Footer**: Tanggal pembuatan

```javascript
<div className="card">
  <div className="card-header">
    <span className="badge">{note.category}</span>
    <button onClick={() => handleTogglePin(note._id)}>📌</button>
    <button onClick={() => handleEdit(note)}>✏️</button>
    <button onClick={() => handleDelete(note._id)}>🗑️</button>
  </div>
  <div className="card-body">
    <h5>{note.title}</h5>
    <p>{note.content}</p>
  </div>
  <div className="card-footer">
    <small>Created: {formatDate(note.createdAt)}</small>
  </div>
</div>
```

---

## 🔄 Alur Kerja Aplikasi

### 1. **Alur Registrasi**
```
User buka /register
  ↓
Isi form (nama, email, password)
  ↓
Klik "Register"
  ↓
POST ke /register
  ↓
Backend validasi & simpan ke database
  ↓
Backend kirim token & data user
  ↓
Frontend simpan ke localStorage
  ↓
Redirect ke /notes
```

### 2. **Alur Login**
```
User buka /login
  ↓
Isi form (email, password)
  ↓
Klik "Login"
  ↓
POST ke /login
  ↓
Backend cek kredensial
  ↓
Backend kirim token & data user
  ↓
Frontend simpan ke localStorage
  ↓
Redirect ke /notes
```

### 3. **Alur Buat Catatan**
```
User di halaman /notes
  ↓
Klik "New Note"
  ↓
Form muncul
  ↓
Isi judul, kategori, konten
  ↓
Klik "Create Note"
  ↓
POST ke /notes dengan token
  ↓
Backend simpan ke database
  ↓
Frontend refresh daftar catatan
  ↓
Catatan baru muncul di grid
```

### 4. **Alur Edit Catatan**
```
User klik tombol Edit (✏️)
  ↓
Form muncul dengan data catatan
  ↓
User ubah data
  ↓
Klik "Update Note"
  ↓
PUT ke /notes/:id dengan token
  ↓
Backend update di database
  ↓
Frontend refresh daftar catatan
  ↓
Catatan terupdate muncul
```

### 5. **Alur Hapus Catatan**
```
User klik tombol Delete (🗑️)
  ↓
Muncul konfirmasi
  ↓
User klik "OK"
  ↓
DELETE ke /notes/:id dengan token
  ↓
Backend hapus dari database
  ↓
Frontend refresh daftar catatan
  ↓
Catatan hilang dari grid
```

---

## 🎨 Fitur-Fitur Aplikasi

### 1. **Autentikasi & Keamanan**
- ✅ Register dengan validasi
- ✅ Login dengan token JWT
- ✅ Token disimpan di localStorage
- ✅ Protected routes (harus login)
- ✅ Auto logout jika token invalid
- ✅ Logout manual

### 2. **Manajemen Catatan**
- ✅ CRUD lengkap (Create, Read, Update, Delete)
- ✅ Pin/Unpin catatan penting
- ✅ Kategorisasi (5 kategori)
- ✅ Tampilan grid responsif
- ✅ Preview konten di card
- ✅ Tanggal pembuatan

### 3. **Dashboard**
- ✅ Statistik total catatan
- ✅ Jumlah catatan yang di-pin
- ✅ Jumlah kategori
- ✅ 5 catatan terbaru
- ✅ Daftar kategori dengan jumlah
- ✅ Quick actions
- ✅ Profil user

### 4. **User Experience**
- ✅ Loading state saat proses
- ✅ Pesan error yang jelas
- ✅ Konfirmasi sebelum hapus
- ✅ Form validation
- ✅ Responsive design (mobile-friendly)
- ✅ Icon emoji untuk visual menarik
- ✅ Color coding untuk kategori

---

## 🚀 Cara Menjalankan

### 1. **Install Dependencies**
```bash
cd client
npm install
```

### 2. **Jalankan Development Server**
```bash
npm run dev
```

Aplikasi akan berjalan di: `http://localhost:5173`

### 3. **Build untuk Production**
```bash
npm run build
```

File hasil build akan ada di folder `dist/`

### 4. **Preview Build Production**
```bash
npm run preview
```

---

## 🔑 Konsep Penting

### 1. **State Management dengan useState**
State adalah data yang bisa berubah dalam komponen React.

```javascript
const [email, setEmail] = useState("")
// email = nilai state
// setEmail = fungsi untuk mengubah nilai
// "" = nilai awal
```

Contoh penggunaan:
```javascript
// Baca nilai
console.log(email)

// Ubah nilai
setEmail("user@example.com")

// Bind ke input
<input value={email} onChange={(e) => setEmail(e.target.value)} />
```

### 2. **useEffect untuk Side Effects**
useEffect dijalankan setelah komponen di-render.

```javascript
useEffect(() => {
  // Kode yang dijalankan
  fetchNotes()
}, []) // [] = hanya jalankan sekali saat mount
```

Contoh penggunaan:
- Cek autentikasi saat halaman dibuka
- Fetch data dari API
- Setup event listeners

### 3. **Async/Await untuk API Calls**
Untuk menangani operasi asynchronous (seperti API calls).

```javascript
const handleSubmit = async (e) => {
  e.preventDefault()
  
  try {
    const result = await axios.post(url, data)
    // Berhasil
  } catch (error) {
    // Gagal
  }
}
```

### 4. **localStorage untuk Penyimpanan**
Menyimpan data di browser (tetap ada meski browser ditutup).

```javascript
// Simpan
localStorage.setItem("token", "abc123")
localStorage.setItem("user", JSON.stringify(userData))

// Ambil
const token = localStorage.getItem("token")
const user = JSON.parse(localStorage.getItem("user"))

// Hapus
localStorage.removeItem("token")
```

### 5. **Conditional Rendering**
Menampilkan komponen berdasarkan kondisi.

```javascript
{showForm && <FormComponent />}
// Form hanya muncul jika showForm = true

{loading ? <Spinner /> : <Content />}
// Tampilkan Spinner jika loading, Content jika tidak
```

### 6. **Props dan Event Handlers**
```javascript
// Event handler
<button onClick={handleClick}>Click</button>

// Event dengan parameter
<button onClick={() => handleDelete(noteId)}>Delete</button>

// Event dari form
<form onSubmit={handleSubmit}>
```

---

## 📡 Komunikasi dengan Backend

### Endpoint API yang Digunakan:

| Method | Endpoint | Fungsi | Auth |
|--------|----------|--------|------|
| POST | `/register` | Daftar akun baru | ❌ |
| POST | `/login` | Masuk ke akun | ❌ |
| GET | `/notes` | Ambil semua catatan | ✅ |
| POST | `/notes` | Buat catatan baru | ✅ |
| PUT | `/notes/:id` | Update catatan | ✅ |
| DELETE | `/notes/:id` | Hapus catatan | ✅ |
| PATCH | `/notes/:id/pin` | Pin/Unpin catatan | ✅ |

### Format Request dengan Token:
```javascript
const config = {
  headers: {
    Authorization: `Bearer ${token}`
  }
}

// GET
axios.get(url, config)

// POST
axios.post(url, data, config)

// PUT
axios.put(url, data, config)

// DELETE
axios.delete(url, config)
```

---

## 🎨 Styling dengan Bootstrap

Aplikasi menggunakan Bootstrap 5 untuk styling.

### Class Bootstrap yang Sering Digunakan:

#### Layout:
- `container` - Container responsif
- `row` - Baris grid
- `col-md-6` - Kolom 6/12 di medium screen
- `d-flex` - Display flex
- `justify-content-between` - Space between
- `align-items-center` - Align center vertikal

#### Komponen:
- `card` - Card container
- `card-header` - Header card
- `card-body` - Body card
- `card-footer` - Footer card
- `btn btn-primary` - Tombol biru
- `badge bg-secondary` - Badge abu-abu
- `form-control` - Input form

#### Spacing:
- `mt-4` - Margin top 4
- `mb-3` - Margin bottom 3
- `p-3` - Padding 3
- `me-2` - Margin end (right) 2

#### Text:
- `text-muted` - Text abu-abu
- `text-center` - Text center
- `fw-bold` - Font weight bold

---

## 🐛 Troubleshooting

### 1. **Error: Cannot read properties of null**
**Penyebab**: User belum login atau token tidak ada
**Solusi**: Cek localStorage dan redirect ke login

### 2. **Error 401 Unauthorized**
**Penyebab**: Token invalid atau expired
**Solusi**: Logout dan login ulang

### 3. **CORS Error**
**Penyebab**: Backend tidak mengizinkan request dari frontend
**Solusi**: Pastikan backend sudah setup CORS

### 4. **Data tidak muncul**
**Penyebab**: API call gagal atau data kosong
**Solusi**: Cek console browser dan network tab

---

## 📚 Kesimpulan

Frontend aplikasi ini dibangun dengan:
- **React** untuk komponen UI yang reusable
- **React Router** untuk navigasi multi-halaman
- **Axios** untuk komunikasi dengan backend
- **Bootstrap** untuk styling yang cepat dan responsif
- **localStorage** untuk menyimpan token dan data user

Struktur kode yang terorganisir dengan pemisahan komponen membuat aplikasi mudah dikembangkan dan di-maintain.

---

## 🔗 Referensi

- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [Axios Documentation](https://axios-http.com)
- [Bootstrap Documentation](https://getbootstrap.com)
- [Vite Documentation](https://vitejs.dev)

---

**Dibuat dengan ❤️ untuk memudahkan pemahaman frontend React**
