import React, { useState } from 'react';
import { Input, Button, Card } from './ui/index';
import { motion } from 'framer-motion';
import { useRef } from 'react';

const SignupForm = ({ onSignupSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const formRef = useRef();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      const res = await fetch('/api/users/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      let data = {};
      try {
        data = await res.json();
      } catch (jsonErr) {
        // If response is empty, ignore
      }
      if (!res.ok) {
        setError(data.message || data.error || 'Signup failed');
        return;
      }
      setSuccess('User registered successfully!');
      setEmail(''); setPassword(''); setName('');
      if (onSignupSuccess) {
        setTimeout(() => {
          setSuccess('');
          onSignupSuccess();
        }, 1200);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSignup} ref={formRef}>
      <div className="flex flex-col gap-4">
        <Input placeholder="Name" label="Name" value={name} onChange={e => setName(e.target.value)} required className="bg-white/60 backdrop-blur-md border border-purple-200 rounded-lg px-4 py-2" />
        <Input placeholder="Email" label="Email" value={email} onChange={e => setEmail(e.target.value)} required className="bg-white/60 backdrop-blur-md border border-purple-200 rounded-lg px-4 py-2" />
        <Input placeholder="Password" label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required className="bg-white/60 backdrop-blur-md border border-purple-200 rounded-lg px-4 py-2" />
        {error && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-500 text-sm text-center">{error}</motion.div>}
        {success && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-green-600 text-sm text-center font-semibold">{success}</motion.div>}
        <Button type="submit" className="bg-gradient-to-r from-purple-500 to-pink-400 text-white font-semibold py-2 rounded-lg shadow-md hover:scale-105 transition-transform">Signup</Button>
      </div>
    </form>
  );
};

export default SignupForm;
