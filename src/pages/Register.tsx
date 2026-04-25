import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, UserPlus } from 'lucide-react';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        navigate('/login');
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Error al registrar usuario');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '100px auto', padding: '40px' }} className="glass animate-fade">
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Crea tu cuenta</h2>
      {error && <div style={{ color: 'white', background: '#ff7675', padding: '10px', borderRadius: '8px', marginBottom: '20px', fontSize: '0.9rem' }}>{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label><Mail size={16} style={{ verticalAlign: 'middle', marginRight: '5px' }} /> Email</label>
          <input type="email" className="form-input" value={email} onChange={e => setEmail(e.target.value)} required placeholder="tu@email.com" />
        </div>
        <div className="form-group">
          <label><Lock size={16} style={{ verticalAlign: 'middle', marginRight: '5px' }} /> Contraseña</label>
          <input type="password" className="form-input" value={password} onChange={e => setPassword(e.target.value)} required placeholder="Mínimo 6 caracteres" />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
          <UserPlus size={20} /> Registrarse
        </button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.9rem' }}>
        ¿Ya tienes cuenta? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '600' }}>Inicia sesión</Link>
      </p>
    </div>
  );
};

export default Register;
