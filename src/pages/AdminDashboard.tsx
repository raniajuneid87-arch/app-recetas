import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Trash2, Users as UsersIcon, Utensils, AlertTriangle } from 'lucide-react';

const AdminDashboard = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [recipes, setRecipes] = useState<any[]>([]);
  const { token } = useAuth();
  const [activeTab, setActiveTab] = useState<'users' | 'recipes'>('users');

  const fetchData = async () => {
    const usersRes = await fetch('http://localhost:5000/api/admin/users', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    setUsers(await usersRes.json());

    const recipesRes = await fetch('http://localhost:5000/api/recipes');
    setRecipes(await recipesRes.json());
  };

  useEffect(() => {
    fetchData();
  }, []);

  const deleteUser = async (id: number) => {
    if (window.confirm('¿Eliminar este usuario? Todas sus recetas se borrarán también.')) {
      await fetch(`http://localhost:5000/api/admin/users/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchData();
    }
  };

  const deleteRecipe = async (id: number) => {
    if (window.confirm('¿Eliminar esta receta definitivamente?')) {
      await fetch(`http://localhost:5000/api/recipes/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchData();
    }
  };

  return (
    <div className="animate-fade">
      <div className="glass" style={{ padding: '40px', marginBottom: '30px' }}>
        <h1 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <AlertTriangle color="var(--primary)" /> Panel de Control Admin
        </h1>
        
        <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
          <button 
            onClick={() => setActiveTab('users')} 
            className={`btn ${activeTab === 'users' ? 'btn-primary' : ''}`}
            style={activeTab !== 'users' ? { background: 'white' } : {}}
          >
            <UsersIcon size={20} /> Usuarios ({users.length})
          </button>
          <button 
            onClick={() => setActiveTab('recipes')} 
            className={`btn ${activeTab === 'recipes' ? 'btn-primary' : ''}`}
            style={activeTab !== 'recipes' ? { background: 'white' } : {}}
          >
            <Utensils size={20} /> Recetas ({recipes.length})
          </button>
        </div>

        <div className="glass" style={{ background: 'white', padding: '0', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: 'rgba(0,0,0,0.05)' }}>
              <tr>
                <th style={{ padding: '15px', textAlign: 'left' }}>ID</th>
                <th style={{ padding: '15px', textAlign: 'left' }}>{activeTab === 'users' ? 'Email' : 'Título'}</th>
                {activeTab === 'users' && <th style={{ padding: '15px', textAlign: 'left' }}>Rol</th>}
                <th style={{ padding: '15px', textAlign: 'center' }}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {(activeTab === 'users' ? users : recipes).map((item) => (
                <tr key={item.id} style={{ borderTop: '1px solid rgba(0,0,0,0.05)' }}>
                  <td style={{ padding: '15px' }}>{item.id}</td>
                  <td style={{ padding: '15px' }}>{item.email || item.titulo}</td>
                  {activeTab === 'users' && <td style={{ padding: '15px' }}><span className="glass" style={{ padding: '4px 12px', fontSize: '0.8rem', background: item.role === 'admin' ? 'var(--accent)' : 'rgba(0,0,0,0.05)' }}>{item.role}</span></td>}
                  <td style={{ padding: '15px', textAlign: 'center' }}>
                    <button 
                      onClick={() => activeTab === 'users' ? deleteUser(item.id) : deleteRecipe(item.id)}
                      className="btn" 
                      style={{ color: '#ff7675', padding: '8px' }}
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
