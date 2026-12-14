
const { Pool } = require('pg');

const shard1 = new Pool({
    user: 'admin',
    host: 'db-shard1',
    database: 'toko_shard1',
    password: 'admin123',
    port: 5432
});

const shard2 = new Pool({
    user: 'admin',
    host: 'db-shard2',
    database: 'toko_shard2',
    password: 'admin123',
    port: 5432
});

const shard3 = new Pool({
    user: 'admin',
    host: 'db-shard3',
    database: 'toko_shard3',
    password: 'admin123',
    port: 5432
});

module.exports = {
    shard1,
    shard2,
    shard3
};
