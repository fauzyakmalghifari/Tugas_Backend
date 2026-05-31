const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /api/products - Menampilkan semua produk
router.get('/', (req, res) => {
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

// POST /api/products - Menambah produk baru
router.post('/', (req, res) => {
    const { name, price, stock, category } = req.body;

    if (!name || !price || !stock || !category) {
        return res.status(400).json({
            message: 'Semua field (name, price, stock, category) harus diisi'
        });
    }

    const sql = 'INSERT INTO produk (name, price, stock, category) VALUES (?, ?, ?, ?)';

    db.query(sql, [name, price, stock, category], (err, result) => {
        if (err) {
            res.status(500).json({
                message: 'Gagal menambahkan produk',
                error: err
            });
        } else {
            res.status(201).json({
                message: 'Produk berhasil ditambahkan',
                id: result.insertId
            });
        }
    });
});

// PUT /api/products/:id - Mengupdate data produk (Harga/Stok) berdasarkan ID
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { name, price, stock, category } = req.body;

    const sql = 'UPDATE produk SET name = ?, price = ?, stock = ?, category = ? WHERE id = ?';

    db.query(sql, [name, price, stock, category, id], (err, result) => {
        if (err) {
            res.status(500).json({
                message: 'Gagal mengupdate produk',
                error: err
            });
        } else if (result.affectedRows === 0) {
            res.status(404).json({
                message: 'Produk tidak ditemukan'
            });
        } else {
            res.json({
                message: 'Produk berhasil diupdate'
            });
        }
    });
});

// DELETE /api/products/:id - Menghapus produk berdasarkan ID
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM produk WHERE id = ?';

    db.query(sql, [id], (err, result) => {
        if (err) {
            res.status(500).json({
                message: 'Gagal menghapus produk',
                error: err
            });
        } else if (result.affectedRows === 0) {
            res.status(404).json({
                message: 'Produk tidak ditemukan'
            });
        } else {
            res.json({
                message: 'Produk berhasil dihapus'
            });
        }
    });
});

module.exports = router;
