const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const produkRoutes = require('./routes/produk');

app.use('/api/produk', produkRoutes);

app.get('/', (req, res) => {
    res.send('Server Toko Online Berhasil Berjalan!');
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
