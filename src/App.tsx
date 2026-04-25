import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Utensils, LogOut, User as UserIcon, PlusCircle, Shield } from 'lucide-react';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import MyRecipes from './pages/MyRecipes';
import RecipeEditor from './pages/RecipeEditor';
import AdminDashboard from './pages/AdminDashboard';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="glass" style={{ margin: '20px', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: '20px', zIndex: 100 }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: 'var(--primary)', fontSize: '1.5rem', fontWeight: 'bold' }}>
        <Utensils size={32} />
        <span>GourmetApp</span>
      </Link>
      
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        {user ? (
          <>
            <Link to="/mis-recetas" className="btn" style={{ color: '#2d3436' }}>
              <UserIcon size={20} /> Mis Recetas
            </Link>
            <Link to="/crear-receta" className="btn btn-primary">
              <PlusCircle size={20} /> Nueva Receta
            </Link>
            {user.role === 'admin' && (
              <Link to="/admin" className="btn btn-secondary">
                <Shield size={20} /> Admin
              </Link>
            )}
            <button onClick={logout} className="btn" style={{ color: '#ff7675' }}>
              <LogOut size={20} /> Salir
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn">Iniciar Sesión</Link>
            <Link to="/register" className="btn btn-primary">Registrarse</Link>
          </>
        )}
      </div>
    </nav>
  );
};

const ProtectedRoute = ({ children, adminOnly = false }: { children: JSX.Element, adminOnly?: boolean }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Cargando...</div>;
  if (!user) return <Navigate to="/login" />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/" />;
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <main style={{ padding: '0 20px 40px 20px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/mis-recetas" element={<ProtectedRoute><MyRecipes /></ProtectedRoute>} />
            <Route path="/crear-receta" element={<ProtectedRoute><RecipeEditor /></ProtectedRoute>} />
            <Route path="/editar-receta/:id" element={<ProtectedRoute><RecipeEditor /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
          </Routes>
        </main>
      </Router>
    </AuthProvider>
  );
}

export default App;
