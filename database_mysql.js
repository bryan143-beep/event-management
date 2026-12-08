// XAMPP MySQL Database Adapter for EventFlow
// Connects to local MySQL / MariaDB running in XAMPP on port 3306

export const XAMPP_CONFIG = {
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: '', // default XAMPP MySQL password is empty
  database: 'eventflow_db'
};

/**
 * Helper to check connection or execute queries if mysql2 is available.
 * If mysql2 is not yet installed, you can run: npm install mysql2
 */
export async function getMysqlConnection() {
  try {
    const mysql = await import('mysql2/promise');
    const connection = await mysql.createConnection(XAMPP_CONFIG);
    return connection;
  } catch (err) {
    console.warn('[NOTICE] mysql2 package not loaded or MySQL connection failed.');
    console.warn('To use XAMPP MySQL directly with Node, run: npm install mysql2');
    return null;
  }
}
