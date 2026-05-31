const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'toko_express'
});

db.connect((err) => {
    if (err) {
        console.log('Koneksi database gagal:', err);
    } else {
        console.log('Database berhasil terhubung');
    }
});

module.exports = db;
