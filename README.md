# 📚 API Sistem Informasi Mahasiswa — ExpressJS

REST API sederhana menggunakan **Express.js** dengan lebih dari 10 endpoint dan format JSON untuk Request & Response.

---

## 🚀 Cara Menjalankan

```bash
npm install
node index.js
```

Server akan berjalan di: `http://localhost:3000`

---

## 📋 Daftar Endpoint (12 Endpoint)

### 🔵 Endpoint Umum

| No | Method | Endpoint | Deskripsi |
|----|--------|----------|-----------|
| 1 | GET | `/` | Info API & daftar endpoint |
| 12 | GET | `/statistik` | Statistik data mahasiswa |

---

### 🟢 Mahasiswa

| No | Method | Endpoint | Deskripsi |
|----|--------|----------|-----------|
| 2 | GET | `/mahasiswa` | Ambil semua mahasiswa |
| 3 | GET | `/mahasiswa/search?q=nama` | Cari mahasiswa |
| 4 | GET | `/mahasiswa/:id` | Ambil mahasiswa by ID |
| 5 | POST | `/mahasiswa` | Tambah mahasiswa baru |
| 6 | PUT | `/mahasiswa/:id` | Update seluruh data |
| 7 | PATCH | `/mahasiswa/:id` | Update sebagian data |
| 8 | DELETE | `/mahasiswa/:id` | Hapus mahasiswa |

---

### 🟡 Mata Kuliah

| No | Method | Endpoint | Deskripsi |
|----|--------|----------|-----------|
| 9 | GET | `/matakuliah` | Ambil semua mata kuliah |
| 10 | POST | `/matakuliah` | Tambah mata kuliah baru |
| 11 | DELETE | `/matakuliah/:id` | Hapus mata kuliah |

---

## 📦 Format Response

Semua response menggunakan format JSON:

```json
{
  "status": "success | error",
  "message": "Pesan keterangan",
  "data": { ... },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

## 🔍 Contoh Request & Response

### 1️⃣ GET `/mahasiswa`
**Response 200:**
```json
{
  "status": "success",
  "message": "Berhasil mengambil 3 data mahasiswa",
  "data": [
    { "id": 1, "nim": "20210001", "nama": "Andi Pratama", "jurusan": "Informatika", "semester": 5, "ipk": 3.75 }
  ],
  "timestamp": "2024-01-15T10:00:00.000Z"
}
```

---

### 2️⃣ GET `/mahasiswa/search?q=andi`
**Response 200:**
```json
{
  "status": "success",
  "message": "Ditemukan 1 mahasiswa",
  "data": [
    { "id": 1, "nim": "20210001", "nama": "Andi Pratama", "jurusan": "Informatika", "semester": 5, "ipk": 3.75 }
  ]
}
```

---

### 3️⃣ GET `/mahasiswa/1`
**Response 200:**
```json
{
  "status": "success",
  "message": "Berhasil mengambil data mahasiswa",
  "data": { "id": 1, "nim": "20210001", "nama": "Andi Pratama", "jurusan": "Informatika", "semester": 5, "ipk": 3.75 }
}
```

---

### 4️⃣ POST `/mahasiswa`
**Request Body:**
```json
{
  "nim": "20210010",
  "nama": "Dina Rahayu",
  "jurusan": "Informatika",
  "semester": 1,
  "ipk": 0.0
}
```
**Response 201:**
```json
{
  "status": "success",
  "message": "Mahasiswa berhasil ditambahkan",
  "data": { "id": 4, "nim": "20210010", "nama": "Dina Rahayu", "jurusan": "Informatika", "semester": 1, "ipk": 0 }
}
```

---

### 5️⃣ PUT `/mahasiswa/1`
**Request Body (semua field wajib):**
```json
{
  "nim": "20210001",
  "nama": "Andi Pratama Updated",
  "jurusan": "Teknik Informatika",
  "semester": 6,
  "ipk": 3.80
}
```
**Response 200:**
```json
{
  "status": "success",
  "message": "Data mahasiswa berhasil diperbarui (PUT)",
  "data": { "id": 1, "nim": "20210001", "nama": "Andi Pratama Updated", ... }
}
```

---

### 6️⃣ PATCH `/mahasiswa/1`
**Request Body (hanya field yang ingin diubah):**
```json
{
  "ipk": 3.95,
  "semester": 6
}
```
**Response 200:**
```json
{
  "status": "success",
  "message": "Data mahasiswa berhasil diperbarui sebagian (PATCH)",
  "data": { "id": 1, "nim": "20210001", "nama": "Andi Pratama", "ipk": 3.95, "semester": 6 }
}
```

---

### 7️⃣ DELETE `/mahasiswa/1`
**Response 200:**
```json
{
  "status": "success",
  "message": "Mahasiswa \"Andi Pratama\" berhasil dihapus",
  "data": { "id": 1, "nim": "20210001", "nama": "Andi Pratama", ... }
}
```

---

### 8️⃣ POST `/matakuliah`
**Request Body:**
```json
{
  "kode": "TIF301",
  "nama": "Kecerdasan Buatan",
  "sks": 3,
  "dosen": "Dr. Rizky"
}
```

---

### 9️⃣ GET `/statistik`
**Response 200:**
```json
{
  "status": "success",
  "message": "Statistik berhasil diambil",
  "data": {
    "total_mahasiswa": 3,
    "total_mata_kuliah": 3,
    "rata_rata_ipk": 3.72,
    "ipk_tertinggi": { "nama": "Citra Dewi", "ipk": 3.90 },
    "ipk_terendah": { "nama": "Budi Santoso", "ipk": 3.50 },
    "distribusi_jurusan": {
      "Informatika": 2,
      "Sistem Informasi": 1
    }
  }
}
```

---

## ⚠️ HTTP Status Code

| Code | Keterangan |
|------|-----------|
| 200 | OK — Request berhasil |
| 201 | Created — Data berhasil dibuat |
| 400 | Bad Request — Validasi gagal |
| 404 | Not Found — Data tidak ditemukan |
| 409 | Conflict — Data duplikat |

---

## 🛠️ Teknologi

- **Runtime**: Node.js
- **Framework**: Express.js v4
- **Format Data**: JSON
- **Storage**: In-Memory (simulasi database)
