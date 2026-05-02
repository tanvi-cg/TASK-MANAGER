import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Star, Zap, ChevronRight } from 'lucide-react';

export default function LevelUpModal({ isOpen, level, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-bg-dark/90 backdrop-blur-xl" 
          />
          
          <motion.div
            initial={{ scale: 0.5, opacity: 0, y: 100 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: -100 }}
            className="relative glass-card p-12 max-w-lg w-full text-center border-primary/50 shadow-[0_0_100px_rgba(14,165,233,0.4)]"
          >
            {/* Background Glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 rounded-full blur-[80px] pointer-events-none" />
            
            <div className="relative z-10">
              <motion.div 
                animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-3xl mx-auto flex items-center justify-center shadow-[0_0_30px_rgba(14,165,233,0.6)] mb-8"
              >
                <Trophy size={48} className="text-white" />
              </motion.div>
              
              <h1 className="text-5xl font-black tracking-tighter mb-4 animate-pulse">
                LEVEL <span className="neon-text text-primary">UP!</span>
              </h1>
              
              <p className="text-xl text-text-secondary mb-8">
                You've ascended to <span className="font-bold text-text-primary uppercase tracking-widest">Level {level}</span>
              </p>
              
              <div className="grid grid-cols-3 gap-4 mb-10">
                {[
                  { label: 'Energy', icon: Zap, value: '+20' },
                  { label: 'Power', icon: Star, value: '+5' },
                  { label: 'Rank', icon: Trophy, value: 'Knight' },
                ].map((reward, i) => (
                  <div key={i} className="bg-bg-dark/50 p-4 rounded-2xl border border-border-dark">
                    <reward.icon size={20} className="mx-auto mb-2 text-primary" />
                    <div className="text-[10px] font-bold text-text-secondary uppercase">{reward.label}</div>
                    <div className="text-sm font-black text-text-primary">{reward.value}</div>
                  </div>
                ))}
              </div>
              
              <button 
                onClick={onClose}
                className="game-button-primary w-full py-5 rounded-2xl text-lg flex items-center justify-center gap-3 group"
              >
                Continue Quest <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            
            {/* Confetti Particles (Mock) */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ 
                    x: 0, 
                    y: 0, 
                    opacity: 1,
                    scale: Math.random() * 0.5 + 0.5
                  }}
                  animate={{ 
                    x: (Math.random() - 0.5) * 600, 
                    y: (Math.random() - 0.5) * 600,
                    opacity: 0,
                    rotate: Math.random() * 360
                  }}
                  transition={{ duration: 1.5, delay: 0.2 }}
                  className="absolute left-1/2 top-1/2 w-3 h-3 bg-primary rounded-full"
                />
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
