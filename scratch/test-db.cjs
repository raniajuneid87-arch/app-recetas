const db = require('../server/db.cjs');
const users = db.prepare('SELECT email, role FROM usuarios').all();
const recipes = db.prepare('SELECT * FROM recetas').all();
console.log('USUARIOS:', users);
console.log('RECETAS:', recipes);
process.exit(0);
