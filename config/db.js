const knex = require('knex');

const knexdb = knex({
  client: 'mysql2',
  connection: {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',  
    database: process.env.DB_NAME || '',
  },
  pool: { min: 2, max: 10 }
});

module.exports = knexdb;
