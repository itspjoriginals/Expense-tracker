import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, Tabs } from './components/ui/index';
import { TabsList, TabsTrigger, TabsContent } from './components/ui/tabs';
import LoginForm from './components/LoginForm';
import SignupForm from './components/SignupForm';

const Home = () => {
  const [tab, setTab] = useState('login');
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-purple-100 to-pink-200"
    >
      <motion.div
        initial={{ scale: 0.95, boxShadow: '0 0 0 rgba(0,0,0,0)' }}
        animate={{ scale: 1, boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="backdrop-blur-lg bg-white/30 rounded-2xl shadow-lg border border-white/40 p-8 w-full max-w-md"
      >
        <h1 className="text-3xl font-bold text-center mb-6 text-purple-700 drop-shadow-lg">Welcome to Expense Tracker</h1>
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="flex justify-center mb-4">
            <TabsTrigger value="login" className="mx-2">Login</TabsTrigger>
            <TabsTrigger value="signup" className="mx-2">Signup</TabsTrigger>
          </TabsList>
          <TabsContent value="login">
            <LoginForm onLoginSuccess={() => setTab('dashboard')} />
          </TabsContent>
          <TabsContent value="signup">
            <SignupForm onSignupSuccess={() => setTab('login')} />
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  );
};

export default Home;
