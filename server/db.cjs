const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'recetas.db'));

// Crear tablas
db.exec(`
  CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'user'
  );

  CREATE TABLE IF NOT EXISTS recetas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    ingredientes TEXT NOT NULL,
    pasos TEXT NOT NULL,
    imagen TEXT,
    user_id INTEGER,
    FOREIGN KEY (user_id) REFERENCES usuarios(id) ON DELETE CASCADE
  );
`);

// Insertar admin por defecto si no existe (password: admin123)
// En producción esto se haría de forma más segura
const adminExists = db.prepare('SELECT * FROM usuarios WHERE email = ?').get('admin@recetas.com');
if (!adminExists) {
  const bcrypt = require('bcryptjs');
  const hashedPw = bcrypt.hashSync('admin123', 10);
  db.prepare('INSERT INTO usuarios (email, password, role) VALUES (?, ?, ?)').run('admin@recetas.com', hashedPw, 'admin');
}

module.exports = db;
