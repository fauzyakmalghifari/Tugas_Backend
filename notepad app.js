const express = require('express');
const db = require('./db');

const app = express();
const port = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('API Produk berhasil berjalan');
});

// Menampilkan semua produk
app.get('/produk', (req, res) => {
    const sql = 'SELECT * FROM produk';

    db.query(sql, (err, result) => {
        if (err) {
            res.status(500).json({
                message: 'Gagal mengambil data produk',
                error: err
            });
        } else {
            res.json(result);
        }
    });
});

// Menambahkan produk
app.post('/produk', (req, res) => {
    const { name, price, stock, category } = req.body;

    const sql = 'INSERT INTO produk (name, price, stock, category) VALUES (?, ?, ?, ?)';

    db.query(sql, [name, price, stock, category], (err, result) => {
        if (err) {
            res.status(500).json({
                message: 'Gagal menambahkan produk',
                error: err
            });
        } else {
            res.json({
                message: 'Produk berhasil ditambahkan',
                id: result.insertId
            });
        }
    });
});

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});