# 📚 Wikipedia API Integration Guide

## 🎯 Tujuan Integrasi Wikipedia API

Wikipedia API diintegrasikan ke dalam Note App untuk memberikan fitur **pencarian informasi otomatis** yang sangat berguna bagi mahasiswa dan pelajar.

### Manfaat Utama:
1. **Menambahkan ringkasan informasi otomatis** ke dalam catatan
2. **Mempercepat pencarian definisi dan konsep** tanpa meninggalkan aplikasi
3. **Memperkaya konten notes** dengan informasi dari Wikipedia
4. **Membantu mahasiswa** dalam mencatat materi, tugas, atau konsep belajar

---

## 🚀 4 Method Wikipedia API

### 1️⃣ **Get Article Summary** (Paling Berguna!)
**Endpoint:** `GET /wikipedia/summary?title={article_title}`

**Fungsi:** Mendapatkan ringkasan artikel Wikipedia

**Use Case:**
- User menulis "Machine Learning" di notes
- Klik tombol "Get Info" 
- Muncul summary otomatis dari Wikipedia

**Contoh Request:**
```bash
GET http://localhost:3333/wikipedia/summary?title=Machine Learning
```

**Response:**
```json
{
  "success": true,
  "data": {
    "title": "Machine Learning",
    "description": "Study of algorithms that improve automatically through experience",
    "extract": "Machine learning is a method of data analysis that automates analytical model building...",
    "thumbnail": "https://upload.wikimedia.org/...",
    "url": "https://en.wikipedia.org/wiki/Machine_Learning"
  }
}
```

---

### 2️⃣ **Search Articles**
**Endpoint:** `GET /wikipedia/search?query={keyword}&limit={number}`

**Fungsi:** Mencari artikel Wikipedia berdasarkan keyword

**Use Case:**
- User ingin mencari topik tertentu
- Menampilkan list artikel yang relevan
- User bisa pilih artikel mana yang ingin dibaca

**Contoh Request:**
```bash
GET http://localhost:3333/wikipedia/search?query=artificial intelligence&limit=10
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "title": "Artificial Intelligence",
      "description": "Intelligence demonstrated by machines",
      "url": "https://en.wikipedia.org/wiki/Artificial_Intelligence"
    },
    {
      "title": "AI Ethics",
      "description": "Ethics of artificial intelligence",
      "url": "https://en.wikipedia.org/wiki/AI_Ethics"
    }
  ]
}
```

---

### 3️⃣ **Get Random Article**
**Endpoint:** `GET /wikipedia/random`

**Fungsi:** Mendapatkan artikel random untuk inspirasi

**Use Case:**
- Fitur "Random Knowledge" di dashboard
- Memberikan inspirasi topik baru
- Belajar hal baru setiap hari

**Contoh Request:**
```bash
GET http://localhost:3333/wikipedia/random
```

**Response:**
```json
{
  "success": true,
  "data": {
    "title": "Quantum Computing",
    "description": "Type of computation that uses quantum phenomena",
    "extract": "Quantum computing is a type of computation...",
    "thumbnail": "https://upload.wikimedia.org/...",
    "url": "https://en.wikipedia.org/wiki/Quantum_Computing"
  }
}
```

---

### 4️⃣ **Get Article Media**
**Endpoint:** `GET /wikipedia/media?title={article_title}`

**Fungsi:** Mendapatkan gambar/media dari artikel

**Use Case:**
- Menampilkan gambar ilustrasi untuk notes
- Memperkaya visual catatan
- Membantu pemahaman dengan gambar

**Contoh Request:**
```bash
GET http://localhost:3333/wikipedia/media?title=Python (programming language)
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "title": "Python logo",
      "url": "https://upload.wikimedia.org/wikipedia/commons/..."
    },
    {
      "title": "Python code example",
      "url": "https://upload.wikimedia.org/wikipedia/commons/..."
    }
  ]
}
```

---

## 🧪 Testing di Postman

### Langkah-langkah:

1. **Import Collection**
   - Buka Postman
   - Import file: `Postman_Wikipedia_API_Collection.json`

2. **Jalankan Server**
   ```bash
   cd d:\LOGINREGISTER\server_adonis
   npm run dev
   ```

3. **Test Endpoints**
   - Test 1: Get Article Summary → `Machine Learning`
   - Test 2: Search Articles → `artificial intelligence`
   - Test 3: Get Random Article
   - Test 4: Get Article Media → `Python (programming language)`

---

## 💡 Use Cases untuk Mahasiswa

### Scenario 1: Mencatat Materi Kuliah
**Problem:** Mahasiswa mencatat "Neural Network" tapi tidak paham konsepnya

**Solution:**
1. Ketik "Neural Network" di notes
2. Klik "Get Wikipedia Info"
3. Muncul penjelasan singkat dari Wikipedia
4. Catatan jadi lebih lengkap dan informatif

---

### Scenario 2: Mengerjakan Tugas
**Problem:** Butuh definisi cepat untuk istilah teknis

**Solution:**
1. Search "Data Science" di Wikipedia API
2. Dapat penjelasan singkat
3. Copy paste ke notes
4. Selesai tanpa buka browser

---

### Scenario 3: Belajar Konsep Baru
**Problem:** Ingin belajar topik baru tapi bingung mulai dari mana

**Solution:**
1. Klik "Random Article"
2. Dapat artikel random tentang topik menarik
3. Baca dan pelajari
4. Simpan ke notes jika penting

---

## 🔧 Technical Details

### API Base URL
```
https://en.wikipedia.org/api/rest_v1
```

### Headers Required
```
Api-User-Agent: NoteApp/1.0 (Educational Project)
```

### Rate Limit
- Maximum: 200 requests/second
- Recommended: 10-20 requests/second

### No API Key Required ✅
Wikipedia REST API tidak membutuhkan API key, gratis untuk digunakan!

---

## 📊 Comparison: Quotes API vs Wikipedia API

| Feature | Quotes API (OLD) | Wikipedia API (NEW) |
|---------|------------------|---------------------|
| **Manfaat** | Motivasi | Informasi edukatif |
| **Use Case** | Inspirasi | Belajar & riset |
| **Target User** | Umum | Mahasiswa/pelajar |
| **Integrasi Notes** | ❌ Tidak relevan | ✅ Sangat relevan |
| **Nilai Tambah** | ⭐⭐ | ⭐⭐⭐⭐⭐ |

---

## 🎓 Kesimpulan

Wikipedia API jauh lebih bermanfaat untuk Note App karena:

✅ **Relevan** dengan kebutuhan mahasiswa  
✅ **Memperkaya konten** notes dengan informasi faktual  
✅ **Mempercepat** proses belajar dan riset  
✅ **Gratis** dan tidak perlu API key  
✅ **Reliable** dengan data dari Wikipedia  

---

## 📝 Next Steps

1. ✅ Install dependencies: `npm install axios`
2. ✅ Test semua endpoint di Postman
3. ✅ Integrate ke frontend (React)
4. ✅ Tambahkan UI untuk Wikipedia search
5. ✅ Deploy dan demo ke dosen

---

**Happy Coding! 🚀**
