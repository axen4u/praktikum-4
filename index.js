

// --- PUT update data mahasiswa berdasarkan ID ---
app.put('/api/mahasiswa/:id', (req, res) => {
  const userID = req.params.id;
  const { nama, nim, kelas, prodi } = req.body;

  if (!nama || !nim || !kelas || !prodi) {
    return res.status(400).json({ message: 'Semua field wajib diisi!' });
  }

  const sql = 'UPDATE mahasiswa SET nama = ?, nim = ?, kelas = ?, prodi = ? WHERE id = ?';
  db.query(sql, [nama, nim, kelas, prodi, userID], (err, results) => {
    if (err) {
      console.error('Error updating data:', err);
      return res.status(500).json({ message: 'Database error' });
    }

    if (results.affectedRows === 0) {
      return res.status(404).json({ message: 'Mahasiswa tidak ditemukan' });
    }

    res.status(200).json({ message: 'Data mahasiswa berhasil diperbarui' });
  });
});
