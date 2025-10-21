const express = require('express');
let mysql = require('mysql2');
const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- Route Utama ---
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// --- Jalankan Server ---
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

// --- Koneksi ke Database ---
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Admr130305',
  database: 'biodata',
  port: 3307
});

db.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL: ' + err.stack);
    return;
  }
  console.log('Connection successfully!');
});

// =========================================================
// ================ ROUTE GET dan POST =====================
// =========================================================

// --- GET semua mahasiswa ---
app.get('/api/mahasiswa', (req, res) => {
  db.query('SELECT * FROM mahasiswa', (err, results) => {
    if (err) {
      console.error('Error executing query: ' + err.stack);
      res.status(500).send('Error fetching users');
      return;
    }
    res.json(results);
  });
});

// --- POST tambah data mahasiswa ---
app.post('/api/mahasiswa', (req, res) => {
  const { nama, nim, kelas, prodi } = req.body;

  // Validasi input
  if (!nama || !nim || !kelas || !prodi) {
    return res.status(400).json({ message: 'Nama, NIM, Kelas, dan Prodi wajib diisi!' });
  }

  // Query insert data
  const sql = 'INSERT INTO mahasiswa (nama, nim, kelas, prodi) VALUES (?, ?, ?, ?)';
  db.query(sql, [nama, nim, kelas, prodi], (err, result) => {
    if (err) {
      console.error('Error inserting data: ' + err.stack);
      res.status(500).send('Error inserting data');
      return;
    }
    res.status(201).json({ message: 'Data mahasiswa berhasil ditambahkan', id: result.insertId });
  });
});

