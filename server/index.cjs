const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const db = require('./db.cjs');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_key_recetas';

app.use(cors());
app.use(express.json());

// Middleware de Autenticación
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Token no proporcionado' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Token inválido' });
    req.user = user;
    next();
  });
};

// --- AUTH ENDPOINTS ---

app.post('/api/register', async (req, res) => {
  const { email, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = db.prepare('INSERT INTO usuarios (email, password) VALUES (?, ?)').run(email, hashedPassword);
    res.status(201).json({ id: result.lastInsertRowid, email });
  } catch (error) {
    res.status(400).json({ error: 'El email ya existe o datos inválidos' });
  }
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare('SELECT * FROM usuarios WHERE email = ?').get(email);

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: 'Credenciales incorrectas' });
  }

  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
  res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
});

// --- RECIPES ENDPOINTS ---

app.get('/api/recipes', (req, res) => {
  const recipes = db.prepare('SELECT * FROM recetas').all();
  res.json(recipes);
});

app.get('/api/my-recipes', authenticateToken, (req, res) => {
  const recipes = db.prepare('SELECT * FROM recetas WHERE user_id = ?').all(req.user.id);
  res.json(recipes);
});

app.post('/api/recipes', authenticateToken, (req, res) => {
  const { titulo, ingredientes, pasos, imagen } = req.body;
  const result = db.prepare('INSERT INTO recetas (titulo, ingredientes, pasos, imagen, user_id) VALUES (?, ?, ?, ?, ?)')
    .run(titulo, ingredientes, pasos, imagen, req.user.id);
  res.status(201).json({ id: result.lastInsertRowid, titulo });
});

app.put('/api/recipes/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { titulo, ingredientes, pasos, imagen } = req.body;
  
  // Verificar propiedad
  const recipe = db.prepare('SELECT * FROM recetas WHERE id = ?').get(id);
  if (!recipe) return res.status(404).json({ error: 'Receta no encontrada' });
  if (recipe.user_id !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'No tienes permiso' });
  }

  db.prepare('UPDATE recetas SET titulo = ?, ingredientes = ?, pasos = ?, imagen = ? WHERE id = ?')
    .run(titulo, ingredientes, pasos, imagen, id);
  res.json({ message: 'Receta actualizada' });
});

app.delete('/api/recipes/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const recipe = db.prepare('SELECT * FROM recetas WHERE id = ?').get(id);
  if (!recipe) return res.status(404).json({ error: 'Receta no encontrada' });
  if (recipe.user_id !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'No tienes permiso' });
  }

  db.prepare('DELETE FROM recetas WHERE id = ?').run(id);
  res.json({ message: 'Receta eliminada' });
});

// --- ADMIN ENDPOINTS ---

app.get('/api/admin/users', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Acceso denegado' });
  const users = db.prepare('SELECT id, email, role FROM usuarios').all();
  res.json(users);
});

app.delete('/api/admin/users/:id', authenticateToken, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Acceso denegado' });
  db.prepare('DELETE FROM usuarios WHERE id = ?').run(req.params.id);
  res.json({ message: 'Usuario eliminado' });
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
