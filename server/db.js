import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config({ override: true });

// Parser DATABASE_URL ou utiliser les variables individuelles
let poolConfig;

if (process.env.DATABASE_URL) {
  // Format: mysql://user:password@host:port/database
  const dbUrl = new URL(process.env.DATABASE_URL);
  poolConfig = {
    host: dbUrl.hostname,
    port: parseInt(dbUrl.port) || 3306,
    database: dbUrl.pathname.substring(1), // Enlever le / initial
    user: dbUrl.username,
    password: dbUrl.password,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  };
} else {
  // Fallback pour développement local
  poolConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    database: process.env.DB_NAME || 'travel_agency',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  };
}

// Créer un pool de connexions MySQL
const pool = mysql.createPool(poolConfig);

export default pool;
