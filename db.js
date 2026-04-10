const mysql = require('mysql2');

// Configuración de la conexión
const pool = mysql.createPool({
    host: 'localhost',      // Tu propia PC
    user: 'root',           // Usuario por defecto de MySQL
    password: '122448', // <--- CAMBIA ESTO por la que pusiste en el instalador
    database: 'svo_catalogo', // El nombre de la base de datos que creamos en Workbench
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Esto permite usar async/await en tu index.js
module.exports = pool.promise();