import React from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { Trophy, Medal, Star, Shield, Lock, CheckCircle2 } from 'lucide-react';

export default function Achievements() {
  const { user } = useAppContext();

  const allBadges = [
    { id: 'first_quest', name: 'Initiate', desc: 'Complete your first task', icon: Star, color: 'text-yellow-500' },
    { id: 'ten_tasks', name: 'Productivity Pro', desc: 'Complete 10 tasks', icon: Medal, color: 'text-primary' },
    { id: 'streak_3', name: 'Consistent', desc: 'Maintain a 3-day streak', icon: Shield, color: 'text-secondary' },
    { id: 'level_5', name: 'Rising Star', desc: 'Reach Level 5', icon: Trophy, color: 'text-accent' },
    { id: 'hard_mode', name: 'Hardened', desc: 'Complete 5 Hard missions', icon: Shield, color: 'text-danger' },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-black mb-2 uppercase">Hall of Valor</h1>
        <p className="text-text-secondary">Showcasing your legendary accomplishments.</p>
      </div>

      <div className="glass-card p-2 relative overflow-hidden group">
        <div className="absolute inset-0 bg-primary/10 blur-3xl group-hover:bg-primary/20 transition-colors" />
        <img 
          src="/Users/tanvichoudhary/.gemini/antigravity/brain/11829310-4e20-446c-92c1-a1178a8d1869/tasknova_badges_png_1777199215787.png" 
          alt="Badge Collection" 
          className="w-full h-64 object-cover rounded-xl border border-white/5 relative z-10"
        />
        <div className="absolute bottom-6 left-8 z-20">
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50">Artifact Status</span>
          <h2 className="text-2xl font-black text-white">LEGENDARY COLLECTION</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allBadges.map((badge) => {
          const isUnlocked = user.badges.find(b => b.id === badge.id);
          
          return (
            <motion.div
              key={badge.id}
              whileHover={{ scale: 1.02 }}
              className={`glass-card p-8 flex flex-col items-center text-center transition-all ${
                isUnlocked ? 'border-primary/20' : 'opacity-40 grayscale border-transparent bg-white/5'
              }`}
            >
              <div className={`w-20 h-20 rounded-full bg-bg-dark flex items-center justify-center mb-6 relative ${isUnlocked ? badge.color : 'text-slate-600'}`}>
                <badge.icon size={40} />
                {isUnlocked && (
                  <div className="absolute -top-1 -right-1 bg-accent rounded-full p-1 border-4 border-bg-dark">
                    <CheckCircle2 size={16} className="text-white" />
                  </div>
                )}
                {!isUnlocked && (
                  <div className="absolute inset-0 flex items-center justify-center bg-bg-dark/50 rounded-full">
                    <Lock size={20} className="text-text-secondary" />
                  </div>
                )}
              </div>
              
              <h3 className="text-xl font-bold mb-2">{badge.name}</h3>
              <p className="text-sm text-text-secondary mb-4">{badge.desc}</p>
              
              {isUnlocked ? (
                <div className="text-[10px] font-black uppercase tracking-widest text-primary px-3 py-1 bg-primary/10 rounded-full">
                  Unlocked on {new Date(isUnlocked.unlockedAt).toLocaleDateString()}
                </div>
              ) : (
                <div className="text-[10px] font-black uppercase tracking-widest text-text-secondary px-3 py-1 bg-white/5 rounded-full">
                  Locked
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
