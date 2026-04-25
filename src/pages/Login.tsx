import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, LogIn } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        login(data.token, data.user);
        navigate('/');
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Error al conectar con el servidor');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '100px auto', padding: '40px' }} className="glass animate-fade">
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Bienvenido de nuevo</h2>
      {error && <div style={{ color: 'white', background: '#ff7675', padding: '10px', borderRadius: '8px', marginBottom: '20px', fontSize: '0.9rem' }}>{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label><Mail size={16} style={{ verticalAlign: 'middle', marginRight: '5px' }} /> Email</label>
          <input type="email" className="form-input" value={email} onChange={e => setEmail(e.target.value)} required placeholder="tu@email.com" />
        </div>
        <div className="form-group">
          <label><Lock size={16} style={{ verticalAlign: 'middle', marginRight: '5px' }} /> Contraseña</label>
          <input type="password" className="form-input" value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••" />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
          <LogIn size={20} /> Entrar
        </button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.9rem' }}>
        ¿No tienes cuenta? <Link to="/register" style={{ color: 'var(--primary)', fontWeight: '600' }}>Regístrate</Link>
      </p>
    </div>
  );
};

export default Login;
