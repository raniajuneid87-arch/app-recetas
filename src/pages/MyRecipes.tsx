import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Edit2, Trash2, PlusCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface Recipe {
  id: number;
  titulo: string;
  imagen: string;
}

const MyRecipes = () => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const { token } = useAuth();

  const fetchMyRecipes = () => {
    fetch('http://localhost:5000/api/my-recipes', {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(setRecipes);
  };

  useEffect(() => {
    fetchMyRecipes();
  }, []);

  const deleteRecipe = async (id: number) => {
    if (window.confirm('¿Estás seguro de eliminar esta receta?')) {
      await fetch(`http://localhost:5000/api/recipes/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchMyRecipes();
    }
  };

  return (
    <div className="animate-fade">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <h1>Mis Recetas</h1>
        <Link to="/crear-receta" className="btn btn-primary">
          <PlusCircle size={20} /> Nueva Receta
        </Link>
      </div>

      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <motion.div key={recipe.id} layout className="glass" style={{ display: 'flex', gap: '20px', padding: '15px' }}>
            <img 
              src={recipe.imagen || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=500'} 
              style={{ width: '120px', height: '120px', borderRadius: '12px', objectFit: 'cover' }} 
            />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <h3>{recipe.titulo}</h3>
              <div style={{ display: 'flex', gap: '10px' }}>
                <Link to={`/editar-receta/${recipe.id}`} className="btn" style={{ background: 'rgba(0,0,0,0.05)', padding: '8px 16px' }}>
                  <Edit2 size={16} /> Editar
                </Link>
                <button onClick={() => deleteRecipe(recipe.id)} className="btn" style={{ background: 'rgba(255,118,117,0.1)', color: '#ff7675', padding: '8px 16px' }}>
                  <Trash2 size={16} /> Borrar
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {recipes.length === 0 && (
        <div className="glass" style={{ padding: '60px', textAlign: 'center', marginTop: '40px' }}>
          <p style={{ marginBottom: '20px', opacity: 0.7 }}>Aún no has compartido ninguna receta.</p>
          <Link to="/crear-receta" className="btn btn-primary">¡Empieza ahora!</Link>
        </div>
      )}
    </div>
  );
};

export default MyRecipes;
