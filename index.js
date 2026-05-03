const express = require("express");
const app = express();
const PORT = 3000;

// Middleware untuk parsing JSON
app.use(express.json());

// =============================================
// DATABASE SIMULASI (In-Memory)
// =============================================
let mahasiswa = [
  { id: 1, nim: "20210001", nama: "Andi Pratama", jurusan: "Informatika", semester: 5, ipk: 3.75 },
  { id: 2, nim: "20210002", nama: "Budi Santoso", jurusan: "Sistem Informasi", semester: 3, ipk: 3.50 },
  { id: 3, nim: "20210003", nama: "Citra Dewi", jurusan: "Informatika", semester: 7, ipk: 3.90 },
];

let mataKuliah = [
  { id: 1, kode: "TIF101", nama: "Algoritma dan Pemrograman", sks: 3, dosen: "Dr. Ahmad" },
  { id: 2, kode: "TIF102", nama: "Basis Data", sks: 3, dosen: "Dr. Sari" },
  { id: 3, kode: "TIF201", nama: "Pemrograman Web", sks: 4, dosen: "Dr. Budi" },
];

let nextMhsId = 4;
let nextMkId = 4;

// =============================================
// HELPER
// =============================================
const sendSuccess = (res, data, message = "Berhasil", statusCode = 200) => {
  return res.status(statusCode).json({
    status: "success",
    message,
    data,
    timestamp: new Date().toISOString(),
  });
};

const sendError = (res, message = "Terjadi kesalahan", statusCode = 400) => {
  return res.status(statusCode).json({
    status: "error",
    message,
    data: null,
    timestamp: new Date().toISOString(),
  });
};

// =============================================
// ENDPOINT 1 — GET /
// Info API
// =============================================
app.get("/", (req, res) => {
  sendSuccess(res, {
    nama_api: "API Sistem Informasi Mahasiswa",
    versi: "1.0.0",
    endpoints: [
      "GET    /mahasiswa               — Ambil semua data mahasiswa",
      "GET    /mahasiswa/:id           — Ambil mahasiswa berdasarkan ID",
      "GET    /mahasiswa/search?q=...  — Cari mahasiswa berdasarkan nama/jurusan",
      "POST   /mahasiswa               — Tambah mahasiswa baru",
      "PUT    /mahasiswa/:id           — Update seluruh data mahasiswa",
      "PATCH  /mahasiswa/:id           — Update sebagian data mahasiswa",
      "DELETE /mahasiswa/:id           — Hapus mahasiswa",
      "GET    /matakuliah              — Ambil semua mata kuliah",
      "POST   /matakuliah              — Tambah mata kuliah baru",
      "DELETE /matakuliah/:id          — Hapus mata kuliah",
      "GET    /statistik               — Statistik data mahasiswa",
    ],
  }, "Selamat datang di API Sistem Informasi Mahasiswa");
});

// =============================================
// ENDPOINT 2 — GET /mahasiswa
// Ambil semua mahasiswa
// =============================================
app.get("/mahasiswa", (req, res) => {
  sendSuccess(res, mahasiswa, `Berhasil mengambil ${mahasiswa.length} data mahasiswa`);
});

// =============================================
// ENDPOINT 3 — GET /mahasiswa/search
// Cari mahasiswa (HARUS sebelum /mahasiswa/:id)
// =============================================
app.get("/mahasiswa/search", (req, res) => {
  const { q, jurusan } = req.query;

  if (!q && !jurusan) {
    return sendError(res, "Query parameter 'q' atau 'jurusan' diperlukan. Contoh: /mahasiswa/search?q=andi", 400);
  }

  let hasil = [...mahasiswa];

  if (q) {
    hasil = hasil.filter(
      (m) =>
        m.nama.toLowerCase().includes(q.toLowerCase()) ||
        m.nim.includes(q)
    );
  }

  if (jurusan) {
    hasil = hasil.filter((m) =>
      m.jurusan.toLowerCase().includes(jurusan.toLowerCase())
    );
  }

  if (hasil.length === 0) {
    return sendError(res, "Mahasiswa tidak ditemukan", 404);
  }

  sendSuccess(res, hasil, `Ditemukan ${hasil.length} mahasiswa`);
});

// =============================================
// ENDPOINT 4 — GET /mahasiswa/:id
// Ambil mahasiswa berdasarkan ID
// =============================================
app.get("/mahasiswa/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const mhs = mahasiswa.find((m) => m.id === id);

  if (!mhs) {
    return sendError(res, `Mahasiswa dengan ID ${id} tidak ditemukan`, 404);
  }

  sendSuccess(res, mhs, "Berhasil mengambil data mahasiswa");
});

// =============================================
// ENDPOINT 5 — POST /mahasiswa
// Tambah mahasiswa baru
// =============================================
app.post("/mahasiswa", (req, res) => {
  const { nim, nama, jurusan, semester, ipk } = req.body;

  // Validasi
  if (!nim || !nama || !jurusan || !semester) {
    return sendError(res, "Field nim, nama, jurusan, dan semester wajib diisi", 400);
  }

  // Cek NIM duplikat
  const nimExist = mahasiswa.find((m) => m.nim === nim);
  if (nimExist) {
    return sendError(res, `NIM ${nim} sudah terdaftar`, 409);
  }

  const mahasiswaBaru = {
    id: nextMhsId++,
    nim,
    nama,
    jurusan,
    semester: parseInt(semester),
    ipk: ipk ? parseFloat(ipk) : 0.0,
  };

  mahasiswa.push(mahasiswaBaru);
  sendSuccess(res, mahasiswaBaru, "Mahasiswa berhasil ditambahkan", 201);
});

// =============================================
// ENDPOINT 6 — PUT /mahasiswa/:id
// Update SELURUH data mahasiswa
// =============================================
app.put("/mahasiswa/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = mahasiswa.findIndex((m) => m.id === id);

  if (index === -1) {
    return sendError(res, `Mahasiswa dengan ID ${id} tidak ditemukan`, 404);
  }

  const { nim, nama, jurusan, semester, ipk } = req.body;

  if (!nim || !nama || !jurusan || !semester) {
    return sendError(res, "PUT memerlukan semua field: nim, nama, jurusan, semester, ipk", 400);
  }

  // Cek NIM duplikat (kecuali milik sendiri)
  const nimExist = mahasiswa.find((m) => m.nim === nim && m.id !== id);
  if (nimExist) {
    return sendError(res, `NIM ${nim} sudah digunakan mahasiswa lain`, 409);
  }

  mahasiswa[index] = {
    id,
    nim,
    nama,
    jurusan,
    semester: parseInt(semester),
    ipk: ipk ? parseFloat(ipk) : 0.0,
  };

  sendSuccess(res, mahasiswa[index], "Data mahasiswa berhasil diperbarui (PUT)");
});

// =============================================
// ENDPOINT 7 — PATCH /mahasiswa/:id
// Update SEBAGIAN data mahasiswa
// =============================================
app.patch("/mahasiswa/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = mahasiswa.findIndex((m) => m.id === id);

  if (index === -1) {
    return sendError(res, `Mahasiswa dengan ID ${id} tidak ditemukan`, 404);
  }

  if (Object.keys(req.body).length === 0) {
    return sendError(res, "Request body tidak boleh kosong", 400);
  }

  // Hanya update field yang dikirim
  mahasiswa[index] = { ...mahasiswa[index], ...req.body, id };

  sendSuccess(res, mahasiswa[index], "Data mahasiswa berhasil diperbarui sebagian (PATCH)");
});

// =============================================
// ENDPOINT 8 — DELETE /mahasiswa/:id
// Hapus mahasiswa
// =============================================
app.delete("/mahasiswa/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = mahasiswa.findIndex((m) => m.id === id);

  if (index === -1) {
    return sendError(res, `Mahasiswa dengan ID ${id} tidak ditemukan`, 404);
  }

  const dihapus = mahasiswa.splice(index, 1)[0];
  sendSuccess(res, dihapus, `Mahasiswa "${dihapus.nama}" berhasil dihapus`);
});

// =============================================
// ENDPOINT 9 — GET /matakuliah
// Ambil semua mata kuliah
// =============================================
app.get("/matakuliah", (req, res) => {
  sendSuccess(res, mataKuliah, `Berhasil mengambil ${mataKuliah.length} mata kuliah`);
});

// =============================================
// ENDPOINT 10 — POST /matakuliah
// Tambah mata kuliah baru
// =============================================
app.post("/matakuliah", (req, res) => {
  const { kode, nama, sks, dosen } = req.body;

  if (!kode || !nama || !sks || !dosen) {
    return sendError(res, "Field kode, nama, sks, dan dosen wajib diisi", 400);
  }

  const kodeExist = mataKuliah.find((mk) => mk.kode === kode);
  if (kodeExist) {
    return sendError(res, `Kode mata kuliah ${kode} sudah terdaftar`, 409);
  }

  const mkBaru = {
    id: nextMkId++,
    kode,
    nama,
    sks: parseInt(sks),
    dosen,
  };

  mataKuliah.push(mkBaru);
  sendSuccess(res, mkBaru, "Mata kuliah berhasil ditambahkan", 201);
});

// =============================================
// ENDPOINT 11 — DELETE /matakuliah/:id
// Hapus mata kuliah
// =============================================
app.delete("/matakuliah/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = mataKuliah.findIndex((mk) => mk.id === id);

  if (index === -1) {
    return sendError(res, `Mata kuliah dengan ID ${id} tidak ditemukan`, 404);
  }

  const dihapus = mataKuliah.splice(index, 1)[0];
  sendSuccess(res, dihapus, `Mata kuliah "${dihapus.nama}" berhasil dihapus`);
});

// =============================================
// ENDPOINT 12 — GET /statistik
// Statistik data mahasiswa
// =============================================
app.get("/statistik", (req, res) => {
  const totalMahasiswa = mahasiswa.length;
  const rataIpk = mahasiswa.reduce((sum, m) => sum + m.ipk, 0) / totalMahasiswa || 0;

  const perJurusan = mahasiswa.reduce((acc, m) => {
    acc[m.jurusan] = (acc[m.jurusan] || 0) + 1;
    return acc;
  }, {});

  const ipkTertinggi = mahasiswa.reduce((max, m) => (m.ipk > max.ipk ? m : max), mahasiswa[0] || {});
  const ipkTerendah = mahasiswa.reduce((min, m) => (m.ipk < min.ipk ? m : min), mahasiswa[0] || {});

  sendSuccess(res, {
    total_mahasiswa: totalMahasiswa,
    total_mata_kuliah: mataKuliah.length,
    rata_rata_ipk: parseFloat(rataIpk.toFixed(2)),
    ipk_tertinggi: ipkTertinggi ? { nama: ipkTertinggi.nama, ipk: ipkTertinggi.ipk } : null,
    ipk_terendah: ipkTerendah ? { nama: ipkTerendah.nama, ipk: ipkTerendah.ipk } : null,
    distribusi_jurusan: perJurusan,
  }, "Statistik berhasil diambil");
});

// =============================================
// 404 Handler
// =============================================
app.use((req, res) => {
  sendError(res, `Endpoint ${req.method} ${req.path} tidak ditemukan`, 404);
});

// =============================================
// START SERVER
// =============================================
app.listen(PORT, () => {
  console.log(`✅ Server berjalan di http://localhost:${PORT}`);
  console.log(`📋 Dokumentasi API tersedia di http://localhost:${PORT}/`);
});

module.exports = app;
