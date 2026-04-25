import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Save, ArrowLeft, Image as ImageIcon } from 'lucide-react';

const RecipeEditor = () => {
  const { id } = useParams();
  const { token } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(!!id);
  const [formData, setFormData] = useState({
    titulo: '',
    ingredientes: '',
    pasos: '',
    imagen: ''
  });

  useEffect(() => {
    if (id) {
      fetch(`http://localhost:5000/api/recipes`)
        .then(res => res.json())
        .then(recipes => {
          const recipe = recipes.find((r: any) => r.id === parseInt(id));
          if (recipe) setFormData(recipe);
          setLoading(false);
        });
    }
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = id ? `http://localhost:5000/api/recipes/${id}` : 'http://localhost:5000/api/recipes';
    const method = id ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(formData)
    });

    if (res.ok) navigate('/mis-recetas');
  };

  if (loading) return <div>Cargando receta...</div>;

  return (
    <div className="animate-fade" style={{ maxWidth: '800px', margin: '40px auto' }}>
      <button onClick={() => navigate(-1)} className="btn" style={{ marginBottom: '20px' }}>
        <ArrowLeft size={20} /> Volver
      </button>

      <div className="glass" style={{ padding: '40px' }}>
        <h2 style={{ marginBottom: '30px' }}>{id ? 'Editar Receta' : 'Nueva Receta'}</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Título de la receta</label>
            <input 
              className="form-input" 
              value={formData.titulo} 
              onChange={e => setFormData({...formData, titulo: e.target.value})} 
              required 
              placeholder="Ej: Pasta Carbonara Auténtica"
            />
          </div>

          <div className="form-group">
            <label><ImageIcon size={16} /> URL de la imagen</label>
            <input 
              className="form-input" 
              value={formData.imagen} 
              onChange={e => setFormData({...formData, imagen: e.target.value})} 
              placeholder="https://images.unsplash.com/..."
            />
          </div>

          <div className="form-group">
            <label>Ingredientes</label>
            <textarea 
              className="form-input" 
              style={{ minHeight: '120px', resize: 'vertical' }}
              value={formData.ingredientes} 
              onChange={e => setFormData({...formData, ingredientes: e.target.value})} 
              required 
              placeholder="Lista de ingredientes separados por comas..."
            />
          </div>

          <div className="form-group">
            <label>Pasos de preparación</label>
            <textarea 
              className="form-input" 
              style={{ minHeight: '200px', resize: 'vertical' }}
              value={formData.pasos} 
              onChange={e => setFormData({...formData, pasos: e.target.value})} 
              required 
              placeholder="Describe los pasos detalladamente..."
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '20px', fontSize: '1.1rem' }}>
            <Save size={20} /> {id ? 'Guardar Cambios' : 'Publicar Receta'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RecipeEditor;
