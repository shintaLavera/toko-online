
const express = require('express');
const router = express.Router();

const { shard1, shard2, shard3 } = require('../config/database');

// Mengambil seluruh produk dari 3 database shard
router.get('/', async (req, res) => {
    try {
        const [data1, data2, data3] = await Promise.all([
            shard1.query('SELECT * FROM produk'),
            shard2.query('SELECT * FROM produk'),
            shard3.query('SELECT * FROM produk')
        ]);

        const semuaProduk = [
            ...data1.rows,
            ...data2.rows,
            ...data3.rows
        ];

        res.json(semuaProduk);

    } catch (error) {
        console.error('Error mengambil produk:', error);

        res.status(500).json({
            message: 'Gagal mengambil data produk',
            error: error.message
        });
    }
});

module.exports = router;
