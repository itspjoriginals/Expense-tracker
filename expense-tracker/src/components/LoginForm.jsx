import React, { useState } from 'react';
import { Input, Button, Card } from './ui/index';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const LoginForm = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      let data = {};
      try {
        data = await res.json();
      } catch (jsonErr) {}
      if (!res.ok) {
        setError(data.message || data.error || 'Login failed');
        return;
      }
      // Save token and redirect
      localStorage.setItem('token', data.token);
      if (onLoginSuccess) {
        onLoginSuccess();
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <div className="flex flex-col gap-4">
        <Input placeholder="Email" label="Email" value={email} onChange={e => setEmail(e.target.value)} required className="bg-white/60 backdrop-blur-md border border-purple-200 rounded-lg px-4 py-2" />
        <Input placeholder="Password" label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required className="bg-white/60 backdrop-blur-md border border-purple-200 rounded-lg px-4 py-2" />
        {error && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-sm text-center">{error}</motion.div>}
        <Button type="submit" className="bg-gradient-to-r from-purple-500 to-pink-400 text-white font-semibold py-2 rounded-lg shadow-md hover:scale-105 transition-transform">Login</Button>
      </div>
    </form>
  );
};

export default LoginForm;
