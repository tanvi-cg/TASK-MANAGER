import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Mail, Lock, ArrowRight, Globe } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAppContext();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simplified login for demo
    login('Player One');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-bg-dark flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[100px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="flex flex-col items-center mb-10">
          <Link to="/" className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(14,165,233,0.5)] mb-6">
            <Zap className="fill-white" size={32} />
          </Link>
          <h1 className="text-3xl font-black tracking-tight mb-2 uppercase">Welcome Citizen</h1>
          <p className="text-text-secondary text-sm">Enter your credentials to access the realm.</p>
        </div>

        <div className="glass-card p-8 border-primary/10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase tracking-widest mb-2">Comms Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                <input 
                  type="email" 
                  required
                  className="w-full bg-bg-dark border border-border-dark rounded-xl pl-12 pr-4 py-3 outline-none focus:border-primary transition-colors"
                  placeholder="name@nexus.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-xs font-bold text-text-secondary uppercase tracking-widest">Access Key</label>
                <a href="#" className="text-xs text-primary font-bold hover:underline">Lost Key?</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                <input 
                  type="password" 
                  required
                  className="w-full bg-bg-dark border border-border-dark rounded-xl pl-12 pr-4 py-3 outline-none focus:border-primary transition-colors"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="w-full game-button-primary py-4 flex items-center justify-center gap-2 text-lg">
              Initialize Access <ArrowRight size={20} />
            </button>
          </form>

          <div className="mt-8">
            <div className="relative flex items-center justify-center mb-6">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border-dark"></div></div>
              <span className="relative px-4 bg-panel-dark text-xs font-bold text-text-secondary uppercase tracking-widest">Alternative Sync</span>
            </div>

            <button className="w-full game-button-secondary py-3 flex items-center justify-center gap-2 mb-4 hover:bg-white/5 transition-colors">
              <Globe size={20} />
              <span>Connect via GitHub</span>
            </button>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-text-secondary">
          New to the realm? <Link to="/signup" className="text-primary font-bold hover:underline">Forge an identity</Link>
        </p>
      </motion.div>
    </div>
  );
}
