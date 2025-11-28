import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, User, Hexagon } from 'lucide-react';
import Button from './Button';

interface LoginProps {
  onLogin: (role: 'admin' | 'viewer') => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'subcont' && password === '12345') {
      onLogin('admin');
    } else if (username === 'pwi2' && password === 'parkland') {
      onLogin('viewer');
    } else {
      setError('Invalid credentials');
      setTimeout(() => setError(''), 2000);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] overflow-hidden relative">
      {/* Background Animated Elements */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[100px]"
      />
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[100px]"
      />

      <motion.div 
        initial={{ opacity: 0, scale: 0.8, rotateX: 20 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="perspective-container z-10 w-full max-w-md p-4"
      >
        <div className="glass-panel rounded-3xl p-8 md:p-12 shadow-2xl border border-white/10 relative overflow-hidden group">
            {/* Decorative Header */}
            <div className="flex justify-center mb-8">
                <div className="relative flex items-center justify-center">
                    <Hexagon size={110} strokeWidth={1.5} className="text-indigo-500 animate-pulse" />
                    <Hexagon size={110} strokeWidth={1.5} className="text-cyan-400 absolute top-0 left-0 animate-ping opacity-20" />
                    
                    {/* Logo Text Inside Hexagon */}
                    <div className="absolute flex flex-col items-center justify-center pointer-events-none pt-1">
                        <span className="text-3xl font-black text-white leading-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">WH</span>
                        <span className="text-[10px] font-bold text-cyan-300 tracking-[0.2em] uppercase mt-0.5 drop-shadow-md">SUBCONT</span>
                    </div>
                </div>
            </div>

            <h2 className="text-3xl font-bold text-center mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                Welcome Back
            </h2>
            <p className="text-center text-slate-400 mb-8">Access the Subcont Dashboard</p>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300 ml-1">Username</label>
                    <div className="relative group/input">
                        <User className="absolute left-4 top-3.5 text-slate-500 group-focus-within/input:text-indigo-400 transition-colors" size={20} />
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full bg-slate-800/50 border border-slate-600 rounded-xl py-3 pl-12 pr-4 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                            placeholder="Enter username"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300 ml-1">Password</label>
                    <div className="relative group/input">
                        <Lock className="absolute left-4 top-3.5 text-slate-500 group-focus-within/input:text-indigo-400 transition-colors" size={20} />
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-slate-800/50 border border-slate-600 rounded-xl py-3 pl-12 pr-4 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                            placeholder="Enter password"
                        />
                    </div>
                </div>

                {error && (
                    <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm text-center"
                    >
                        {error}
                    </motion.div>
                )}

                <Button type="submit" className="w-full">
                    Login to Dashboard
                </Button>
            </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;