import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Users, ChevronRight } from 'lucide-react';

interface Recipe {
  id: number;
  titulo: string;
  ingredientes: string;
  pasos: string;
  imagen: string;
}

const Home = () => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/recipes')
      .then(res => res.json())
      .then(data => {
        setRecipes(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Cargando delicias...</div>;

  return (
    <div className="animate-fade">
      <header style={{ textAlign: 'center', margin: '40px 0' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '10px' }}>Descubre Sabores Únicos</h1>
        <p style={{ opacity: 0.8 }}>Las mejores recetas creadas por nuestra comunidad</p>
      </header>

      <div className="recipe-grid">
        {recipes.map((recipe, index) => (
          <motion.div
            key={recipe.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass"
            style={{ overflow: 'hidden', cursor: 'pointer' }}
          >
            <div style={{ height: '200px', background: `url(${recipe.imagen || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=500'})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <div style={{ padding: '20px' }}>
              <h3 style={{ marginBottom: '10px' }}>{recipe.titulo}</h3>
              <div style={{ display: 'flex', gap: '15px', fontSize: '0.8rem', opacity: 0.7, marginBottom: '15px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> 30 min</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Users size={14} /> 4 pers</span>
              </div>
              <p style={{ fontSize: '0.9rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', marginBottom: '20px', height: '2.8rem' }}>
                {recipe.ingredientes}
              </p>
              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Ver Receta <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
      
      {recipes.length === 0 && (
        <div style={{ textAlign: 'center', padding: '50px', opacity: 0.6 }}>
          No hay recetas aún. ¡Sé el primero en compartir una!
        </div>
      )}
    </div>
  );
};

export default Home;
