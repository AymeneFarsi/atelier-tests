const { Pool } = require('pg');

// Adaptation Windows : port 5433 (5432 occupe par le PostgreSQL natif).
module.exports = new Pool({
  connectionString:
    process.env.DATABASE_URL || 'postgres://test:test@localhost:5433/testdb',
});
