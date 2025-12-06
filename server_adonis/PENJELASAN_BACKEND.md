# 🚀 PENJELASAN BACKEND - APLIKASI NOTES

## 📋 Daftar Isi
1. [Gambaran Umum](#gambaran-umum)
2. [Teknologi yang Digunakan](#teknologi-yang-digunakan)
3. [Struktur Folder](#struktur-folder)
4. [Penjelasan File Utama](#penjelasan-file-utama)
5. [Alur Kerja Backend](#alur-kerja-backend)
6. [API Endpoints](#api-endpoints)
7. [Cara Menjalankan](#cara-menjalankan)

---

## 🎯 Gambaran Umum

Backend aplikasi ini dibangun menggunakan **AdonisJS 6** dengan **TypeScript** dan **MongoDB Atlas** sebagai database. Backend menyediakan REST API untuk:
- Autentikasi pengguna (Register & Login)
- Manajemen catatan (CRUD Operations)
- Keamanan dengan JWT Token
- Validasi data

---

## 🛠️ Teknologi yang Digunakan

### Framework & Library Utama:
- **AdonisJS 6.19.0** - Framework Node.js modern dengan TypeScript
- **MongoDB 6.20.0** - Database NoSQL
- **Mongoose 8.19.1** - ODM (Object Data Modeling) untuk MongoDB
- **JSON Web Token (JWT) 9.0.2** - Untuk autentikasi
- **VineJS 3.0.1** - Validasi data
- **CORS 2.2.1** - Cross-Origin Resource Sharing

### Tools Development:
- **TypeScript 5.8** - Bahasa pemrograman
- **ESLint** - Linter untuk kualitas kode
- **Hot Hook** - Hot reload saat development

---

## 📁 Struktur Folder

```
server_adonis/
├── app/
│   ├── controllers/          # Controller untuk handle request
│   │   ├── auth_controller.ts    # Controller autentikasi
│   │   └── note_controller.ts    # Controller catatan
│   ├── models/               # Model database
│   │   ├── employee.ts           # Model user/karyawan
│   │   └── note.ts               # Model catatan
│   ├── services/             # Service layer
│   │   ├── jwt_service.ts        # Service JWT
│   │   └── mongodb.ts            # Service koneksi MongoDB
│   ├── middleware/           # Middleware
│   └── exceptions/           # Exception handler
├── config/                   # File konfigurasi
│   ├── app.ts
│   ├── cors.ts
│   └── hash.ts
├── start/                    # File startup
│   ├── routes.ts                 # Definisi routes
│   └── kernel.ts                 # Middleware kernel
├── bin/                      # File executable
│   └── server.ts                 # Entry point server
├── .env                      # Environment variables
├── package.json              # Dependencies
└── adonisrc.ts              # Konfigurasi AdonisJS
```

---

## 📄 Penjelasan File Utama

### 1. **bin/server.ts** - Entry Point Server

File ini adalah titik masuk aplikasi backend. Ketika server dijalankan, file ini yang pertama kali dieksekusi.

**Fungsi:**
- Memulai HTTP server
- Load konfigurasi aplikasi
- Menjalankan preload files (routes, kernel)

---

### 2. **start/routes.ts** - Definisi Routes API

File ini mendefinisikan semua endpoint API yang tersedia.

#### Daftar Routes:

**Public Routes (Tidak perlu token):**
```typescript
GET  /              → Info API
POST /register      → Registrasi user baru
POST /login         → Login user
```

**Protected Routes (Perlu token):**
```typescript
GET    /profile         → Ambil profil user
POST   /notes           → Buat catatan baru
GET    /notes           → Ambil semua catatan
PUT    /notes/:id       → Update catatan
DELETE /notes/:id       → Hapus catatan
PATCH  /notes/:id/pin   → Pin/Unpin catatan
```

#### Cara Kerja Routes:
```typescript
// Contoh route register
router.post('/register', [AuthController, 'register'])
// Artinya: POST ke /register akan memanggil method register di AuthController
```

---

### 3. **app/services/mongodb.ts** - Koneksi Database

Service ini mengelola koneksi ke MongoDB Atlas.

#### Fitur:
- ✅ Singleton pattern (koneksi hanya dibuat sekali)
- ✅ Auto-reconnect jika koneksi terputus
- ✅ Connection pooling

#### Cara Kerja:
```typescript
class MongoDBService {
  private isConnected = false

  async connect() {
    if (this.isConnected) {
      return  // Jika sudah terkoneksi, skip
    }

    const uri = "mongodb+srv://username:password@cluster.mongodb.net/noteapp"
    await mongoose.connect(uri)
    this.isConnected = true
  }
}
```

#### Connection String:
```
mongodb+srv://[username]:[password]@[cluster]/[database]
```
- **username**: abenk223jr_db_user
- **password**: mursyid513@ (di-encode jadi mursyid513%40)
- **cluster**: cluster0.dfjcoqf.mongodb.net
- **database**: noteapp

---

### 4. **app/services/jwt_service.ts** - JSON Web Token

Service untuk generate dan verify JWT token.

#### Fungsi Utama:

**1. generateToken()** - Membuat Token
```typescript
generateToken(payload: any): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '30d' })
}
```
- Input: Data user (userId, email)
- Output: Token string
- Expired: 30 hari

**2. verifyToken()** - Verifikasi Token
```typescript
verifyToken(token: string): any {
  return jwt.verify(token, JWT_SECRET)
}
```
- Input: Token string
- Output: Data user yang ter-decode
- Throw error jika token invalid/expired

#### Contoh Token:
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2NWY...
```

---

### 5. **app/models/employee.ts** - Model User

Model untuk data pengguna/karyawan.

#### Schema:
```typescript
{
  name: String,        // Nama user
  email: String,       // Email (unique)
  password: String,    // Password (ter-hash)
  timestamps: true     // createdAt & updatedAt otomatis
}
```

#### Fitur Keamanan:

**1. Auto Hash Password**
```typescript
employeeSchema.pre('save', async function (next) {
  if (this.isModified('password')) {
    this.password = await hash.make(this.password)
  }
  next()
})
```
- Password otomatis di-hash sebelum disimpan
- Menggunakan bcrypt dari AdonisJS

**2. Verify Password**
```typescript
employeeSchema.methods.verifyPassword = function (password: string) {
  return hash.verify(this.password, password)
}
```
- Method untuk cek password saat login
- Return true/false

---

### 6. **app/models/note.ts** - Model Catatan

Model untuk data catatan.

#### Schema:
```typescript
{
  title: String,           // Judul catatan (required)
  content: String,         // Isi catatan (required)
  userId: ObjectId,        // ID pemilik catatan (required)
  category: String,        // Kategori (default: "General")
  isPinned: Boolean,       // Status pin (default: false)
  timestamps: true         // createdAt & updatedAt
}
```

#### Relasi:
- `userId` merujuk ke model `Employee`
- Setiap catatan punya 1 pemilik
- 1 user bisa punya banyak catatan

---

### 7. **app/controllers/auth_controller.ts** - Controller Autentikasi

Controller untuk handle registrasi dan login.

#### Method yang Tersedia:

**1. register()** - Registrasi User Baru

**Alur Proses:**
```
1. Terima data: name, email, password
2. Cek apakah email sudah terdaftar
3. Jika sudah ada → Return error 400
4. Jika belum → Buat user baru
5. Hash password otomatis (via model)
6. Simpan ke database
7. Generate JWT token
8. Return: user data + token
```

**Request:**
```json
POST /register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response Sukses:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "65f1234...",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

**Response Error:**
```json
{
  "success": false,
  "message": "Email already exists"
}
```

---

**2. login()** - Login User

**Alur Proses:**
```
1. Terima data: email, password
2. Cari user berdasarkan email
3. Jika tidak ada → Return error
4. Verify password dengan hash
5. Jika salah → Return error
6. Jika benar → Generate token
7. Return: user data + token
```

**Request:**
```json
POST /login
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response Sukses:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "65f1234...",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIs..."
  }
}
```

---

**3. getUserProfile()** - Ambil Profil User

**Alur Proses:**
```
1. Ambil token dari header Authorization
2. Verify token
3. Ambil userId dari token
4. Cari user di database
5. Return data user (tanpa password)
```

**Request:**
```
GET /profile
Headers: {
  Authorization: "Bearer eyJhbGciOiJIUzI1NiIs..."
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "65f1234...",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### 8. **app/controllers/note_controller.ts** - Controller Catatan

Controller untuk handle semua operasi catatan.

#### Method yang Tersedia:

**1. createNote()** - Buat Catatan Baru

**Alur Proses:**
```
1. Verify token dari header
2. Ambil userId dari token
3. Terima data: title, content, category
4. Buat catatan baru dengan userId
5. Simpan ke database
6. Return catatan yang dibuat
```

**Request:**
```json
POST /notes
Headers: { Authorization: "Bearer token..." }
Body: {
  "title": "Meeting Notes",
  "content": "Discuss project timeline",
  "category": "Work"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Note created successfully",
  "data": {
    "_id": "65f5678...",
    "title": "Meeting Notes",
    "content": "Discuss project timeline",
    "category": "Work",
    "userId": "65f1234...",
    "isPinned": false,
    "createdAt": "2024-01-01T10:00:00.000Z"
  }
}
```

---

**2. getNotes()** - Ambil Semua Catatan

**Alur Proses:**
```
1. Verify token
2. Ambil userId dari token
3. Cari semua catatan milik user tersebut
4. Sort berdasarkan createdAt (terbaru dulu)
5. Return array catatan
```

**Request:**
```
GET /notes
Headers: { Authorization: "Bearer token..." }
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "65f5678...",
      "title": "Meeting Notes",
      "content": "Discuss project timeline",
      "category": "Work",
      "isPinned": true,
      "createdAt": "2024-01-01T10:00:00.000Z"
    },
    {
      "_id": "65f5679...",
      "title": "Shopping List",
      "content": "Buy groceries",
      "category": "Personal",
      "isPinned": false,
      "createdAt": "2024-01-01T09:00:00.000Z"
    }
  ]
}
```

---

**3. updateNote()** - Update Catatan

**Alur Proses:**
```
1. Verify token
2. Ambil noteId dari URL params
3. Cari catatan berdasarkan noteId DAN userId
4. Jika tidak ada → Return error 404
5. Update field yang dikirim
6. Simpan perubahan
7. Return catatan yang sudah diupdate
```

**Request:**
```json
PUT /notes/65f5678...
Headers: { Authorization: "Bearer token..." }
Body: {
  "title": "Updated Meeting Notes",
  "content": "New content",
  "category": "Work"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Note updated successfully",
  "data": {
    "_id": "65f5678...",
    "title": "Updated Meeting Notes",
    "content": "New content",
    "category": "Work",
    "updatedAt": "2024-01-01T11:00:00.000Z"
  }
}
```

---

**4. deleteNote()** - Hapus Catatan

**Alur Proses:**
```
1. Verify token
2. Ambil noteId dari URL params
3. Hapus catatan berdasarkan noteId DAN userId
4. Jika tidak ada → Return error 404
5. Return success message
```

**Request:**
```
DELETE /notes/65f5678...
Headers: { Authorization: "Bearer token..." }
```

**Response:**
```json
{
  "success": true,
  "message": "Note deleted successfully"
}
```

---

**5. togglePinNote()** - Pin/Unpin Catatan

**Alur Proses:**
```
1. Verify token
2. Ambil noteId dari URL params
3. Cari catatan
4. Toggle isPinned (true → false, false → true)
5. Simpan perubahan
6. Return catatan yang sudah diupdate
```

**Request:**
```
PATCH /notes/65f5678.../pin
Headers: { Authorization: "Bearer token..." }
```

**Response:**
```json
{
  "success": true,
  "message": "Note pinned successfully",
  "data": {
    "_id": "65f5678...",
    "title": "Meeting Notes",
    "isPinned": true
  }
}
```

---

## 🔄 Alur Kerja Backend

### 1. Alur Registrasi
```
Frontend                Backend                  Database
   |                       |                         |
   |--POST /register------>|                         |
   |  {name,email,pass}    |                         |
   |                       |--Cek email exists------>|
   |                       |<----Return result-------|
   |                       |                         |
   |                       |--Hash password          |
   |                       |--Save user------------->|
   |                       |<----User saved----------|
   |                       |                         |
   |                       |--Generate JWT token     |
   |<--Return user+token---|                         |
   |                       |                         |
```

### 2. Alur Login
```
Frontend                Backend                  Database
   |                       |                         |
   |--POST /login--------->|                         |
   |  {email,password}     |                         |
   |                       |--Find user by email---->|
   |                       |<----Return user---------|
   |                       |                         |
   |                       |--Verify password        |
   |                       |--Generate JWT token     |
   |<--Return user+token---|                         |
   |                       |                         |
```

### 3. Alur CRUD Catatan
```
Frontend                Backend                  Database
   |                       |                         |
   |--GET /notes---------->|                         |
   |  Header: Bearer token |                         |
   |                       |--Verify JWT token       |
   |                       |--Extract userId         |
   |                       |--Find notes by userId-->|
   |                       |<----Return notes--------|
   |<--Return notes--------|                         |
   |                       |                         |
```

---

## 🔐 Sistem Keamanan

### 1. Password Hashing
- Password tidak disimpan dalam bentuk plain text
- Menggunakan bcrypt untuk hashing
- Hash otomatis saat user register atau update password

### 2. JWT Authentication
- Setiap request yang butuh autentikasi harus kirim token
- Token dikirim via header: `Authorization: Bearer <token>`
- Token expired dalam 30 hari
- Token berisi: userId dan email

### 3. Authorization
- Setiap operasi catatan dicek kepemilikan
- User hanya bisa akses catatan miliknya sendiri
- Query selalu include userId untuk filter

**Contoh:**
```typescript
// User A tidak bisa hapus catatan User B
const note = await NoteModel.findOne({ 
  _id: noteId, 
  userId: decoded.userId  // Filter by owner
})
```

---

## 📡 API Endpoints Lengkap

### Authentication Endpoints

| Method | Endpoint | Auth | Deskripsi |
|--------|----------|------|-----------|
| POST | `/register` | ❌ | Registrasi user baru |
| POST | `/login` | ❌ | Login user |
| GET | `/profile` | ✅ | Ambil profil user |

### Notes Endpoints

| Method | Endpoint | Auth | Deskripsi |
|--------|----------|------|-----------|
| POST | `/notes` | ✅ | Buat catatan baru |
| GET | `/notes` | ✅ | Ambil semua catatan user |
| PUT | `/notes/:id` | ✅ | Update catatan |
| DELETE | `/notes/:id` | ✅ | Hapus catatan |
| PATCH | `/notes/:id/pin` | ✅ | Pin/Unpin catatan |

---

## 🚀 Cara Menjalankan Backend

### 1. Install Dependencies
```bash
cd server_adonis
npm install
```

### 2. Setup Environment
Buat file `.env` dengan isi:
```env
PORT=3333
HOST=localhost
NODE_ENV=development
APP_KEY=sGONiaYzxEZZHO9qPrglxcgS7T9BQu5k
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/noteapp
JWT_SECRET=note-app-secret-key-2024
```

### 3. Jalankan Server Development
```bash
npm run dev
```

Server akan berjalan di: `http://localhost:3333`

### 4. Build untuk Production
```bash
npm run build
npm start
```

---

## 🧪 Testing API dengan Postman/Thunder Client

### 1. Register User
```
POST http://localhost:3333/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```

### 2. Login
```
POST http://localhost:3333/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

Copy token dari response!

### 3. Buat Catatan
```
POST http://localhost:3333/notes
Authorization: Bearer <paste-token-disini>
Content-Type: application/json

{
  "title": "My First Note",
  "content": "This is my first note",
  "category": "General"
}
```

### 4. Ambil Semua Catatan
```
GET http://localhost:3333/notes
Authorization: Bearer <paste-token-disini>
```

---

## 📊 Database Schema

### Collection: employees
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Collection: notes
```javascript
{
  _id: ObjectId,
  title: String,
  content: String,
  userId: ObjectId (ref: employees),
  category: String,
  isPinned: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔧 Konfigurasi Penting

### 1. CORS Configuration
File: `config/cors.ts`
- Mengizinkan request dari frontend (localhost:5173)
- Mengizinkan credentials (cookies, authorization headers)

### 2. Body Parser
- Otomatis parse JSON request body
- Max size: 1MB (default)

### 3. Error Handler
File: `app/exceptions/handler.ts`
- Handle semua error secara global
- Return response JSON yang konsisten

---

## 💡 Tips & Best Practices

### 1. Keamanan
- ✅ Selalu verify token di protected routes
- ✅ Jangan expose password di response
- ✅ Gunakan HTTPS di production
- ✅ Ganti JWT_SECRET dengan random string yang kuat

### 2. Performance
- ✅ Gunakan index di MongoDB untuk field yang sering di-query
- ✅ Limit jumlah data yang di-return
- ✅ Gunakan pagination untuk list data banyak

### 3. Error Handling
- ✅ Selalu gunakan try-catch
- ✅ Return error message yang jelas
- ✅ Log error untuk debugging

### 4. Code Organization
- ✅ Pisahkan logic ke service layer
- ✅ Controller hanya handle request/response
- ✅ Model hanya define schema dan methods

---

## 🐛 Troubleshooting

### Error: "MongoDB connection failed"
**Solusi:**
- Cek connection string di `.env`
- Pastikan IP address di-whitelist di MongoDB Atlas
- Cek username dan password sudah benar

### Error: "Invalid token"
**Solusi:**
- Token mungkin expired (30 hari)
- Login ulang untuk dapat token baru
- Pastikan format header: `Bearer <token>`

### Error: "Email already exists"
**Solusi:**
- Email sudah terdaftar
- Gunakan email lain atau login

---

## 📚 Referensi

- **AdonisJS Docs**: https://docs.adonisjs.com
- **Mongoose Docs**: https://mongoosejs.com
- **JWT.io**: https://jwt.io
- **MongoDB Atlas**: https://www.mongodb.com/cloud/atlas

---

**Dibuat dengan ❤️ menggunakan AdonisJS + MongoDB**
