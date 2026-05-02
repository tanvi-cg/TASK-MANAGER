import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Mail, Lock, User, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Signup() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const { login } = useAppContext();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(formData.name || 'New Adventurer');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-bg-dark flex items-center justify-center p-6 relative overflow-hidden">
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
          <Link to="/" className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.5)] mb-6">
            <Zap className="fill-white" size={32} />
          </Link>
          <h1 className="text-3xl font-black tracking-tight mb-2 uppercase">Forge Identity</h1>
          <p className="text-text-secondary text-sm">Join thousands of architects in the productivity realm.</p>
        </div>

        <div className="glass-card p-8 border-secondary/10">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase tracking-widest mb-2">Display Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                <input 
                  type="text" 
                  required
                  className="w-full bg-bg-dark border border-border-dark rounded-xl pl-12 pr-4 py-3 outline-none focus:border-secondary transition-colors"
                  placeholder="e.g. CodeKnight"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase tracking-widest mb-2">Comms Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                <input 
                  type="email" 
                  required
                  className="w-full bg-bg-dark border border-border-dark rounded-xl pl-12 pr-4 py-3 outline-none focus:border-secondary transition-colors"
                  placeholder="name@nexus.com"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase tracking-widest mb-2">Access Key</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={18} />
                <input 
                  type="password" 
                  required
                  className="w-full bg-bg-dark border border-border-dark rounded-xl pl-12 pr-4 py-3 outline-none focus:border-secondary transition-colors"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 py-2">
              <ShieldCheck size={16} className="text-secondary" />
              <p className="text-[10px] text-text-secondary leading-tight">
                By forging an identity, you agree to the <a href="#" className="text-secondary hover:underline">Realm Protocols</a> and <a href="#" className="text-secondary hover:underline">Data Encryption standards</a>.
              </p>
            </div>

            <button type="submit" className="w-full game-button bg-secondary text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] hover:bg-secondary/90 py-4 flex items-center justify-center gap-2 text-lg mt-2">
              Begin Adventure <ArrowRight size={20} />
            </button>
          </form>
        </div>

        <p className="mt-8 text-center text-sm text-text-secondary">
          Already have an identity? <Link to="/login" className="text-secondary font-bold hover:underline">Access Realm</Link>
        </p>
      </motion.div>
    </div>
  );
}
