const { Pool } = require('pg');
//const initDatabase = require('./initiate_database');

console.log('Connecting to database...');

const pool = new Pool({
    host: 'db',
    user: 'postgres',
    password: 'postgres',
    database: 'MetroDB',
    port: 5432
});

pool.on('connect', () => {
    console.log('Connected to database');
}
);

module.exports = pool;