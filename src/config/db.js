// Module: api/src/config/db.js



/**
 * Conexión a PostgreSQL
 */
import pkg from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const {Pool}=pkg;

// Pool compartido para reutilizar conexiones PostgreSQL en toda la aplicación.
const pool=new Pool({
 host:process.env.DB_HOST,
 user:process.env.DB_USER,
 password:process.env.DB_PASSWORD,
 database:process.env.DB_NAME,
 port:process.env.DB_PORT
});

export default pool;


// Section: Main



