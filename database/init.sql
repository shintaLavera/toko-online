
CREATE TABLE IF NOT EXISTS produk (
    id SERIAL PRIMARY KEY,
    nama_produk VARCHAR(100) NOT NULL,
    kategori VARCHAR(50),
    harga NUMERIC(12,2) NOT NULL,
    stok INTEGER DEFAULT 0
);

INSERT INTO produk (nama_produk, kategori, harga, stok)
VALUES
('Laptop Asus', 'Elektronik', 7500000, 10),
('Mouse Logitech', 'Aksesoris', 150000, 25),
('Keyboard Mechanical', 'Aksesoris', 350000, 15),
('Monitor LG', 'Elektronik', 2200000, 8),
('Headset JBL', 'Aksesoris', 450000, 20);
