import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Zap, 
  ChevronRight, 
  Shield, 
  Target, 
  Trophy,
  Code,
  Layout,
  Cpu
} from 'lucide-react';

export default function Landing() {
  const features = [
    { 
      icon: Target, 
      title: 'Gamified Quests', 
      desc: 'Transform your boring to-do list into an epic RPG adventure with XP and levels.' 
    },
    { 
      icon: Trophy, 
      title: 'Legendary Rewards', 
      desc: 'Earn rare badges and climb the global leaderboard as you master your workflow.' 
    },
    { 
      icon: Cpu, 
      title: 'Neural Analytics', 
      desc: 'Track your productivity evolution with deep insights and performance metrics.' 
    },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-primary/30 overflow-hidden">
      {/* Background Glows */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Nav */}
      <nav className="relative z-10 container mx-auto px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(14,165,233,0.5)]">
            <Zap className="fill-white" size={24} />
          </div>
          <span className="text-xl font-black tracking-tighter neon-text">TASKNOVA</span>
        </div>
        <div className="hidden md:flex items-center gap-10 text-sm font-bold text-slate-400">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#" className="hover:text-white transition-colors">Lore</a>
          <a href="#" className="hover:text-white transition-colors">Guilds</a>
        </div>
        <Link to="/login" className="game-button-primary px-8 py-3 rounded-full text-sm">
          Enter Realm
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative z-10 container mx-auto px-6 pt-20 pb-32 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/50 border border-slate-800 text-primary text-xs font-bold uppercase tracking-widest mb-8"
        >
          <Shield size={14} />
          <span>The Evolution of Productivity is Here</span>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ 
            opacity: 1, 
            y: 0,
            textShadow: [
              "0 0 0px rgba(14,165,233,0)",
              "0 0 20px rgba(14,165,233,0.5)",
              "0 0 0px rgba(14,165,233,0)"
            ]
          }}
          transition={{ 
            duration: 0.8, 
            delay: 0.1,
            textShadow: { repeat: Infinity, duration: 2 }
          }}
          className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[1.1] relative"
        >
          CONQUER YOUR <br />
          <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(14,165,233,0.3)]">
            CODE & CAREER
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mb-12"
        >
          Level up your life with the first gamified task manager designed specifically for 
          developers. Complete quests, earn XP, and become a legendary architect.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <Link to="/signup" className="game-button-primary px-10 py-5 rounded-2xl text-lg flex items-center gap-3">
            Start Your Journey <ChevronRight size={20} />
          </Link>
          <button className="px-10 py-5 rounded-2xl text-lg font-bold bg-slate-900 border border-slate-800 hover:bg-slate-800 transition-colors">
            Watch Trailer
          </button>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-24 w-full max-w-5xl relative"
        >
          <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full scale-75" />
          <div className="glass-card p-2 border-slate-800/50 shadow-2xl relative z-10 rotate-[-1deg]">
            <img 
              src="/Users/tanvichoudhary/.gemini/antigravity/brain/11829310-4e20-446c-92c1-a1178a8d1869/tasknova_hero_banner_png_1777199158767.png" 
              alt="TaskNova Dashboard Preview" 
              className="rounded-xl w-full border border-slate-800 shadow-[0_0_50px_rgba(14,165,233,0.3)]"
            />
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 container mx-auto px-6 py-32 border-t border-slate-900">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group p-8 rounded-3xl bg-slate-900/30 border border-slate-800 hover:border-primary/50 transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-bg-dark border border-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:text-primary transition-all">
                <f.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 container mx-auto px-6 py-12 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-3 opacity-50">
          <Zap size={20} />
          <span className="font-black tracking-tighter">TASKNOVA</span>
        </div>
        <p className="text-slate-500 text-sm">© 2026 TaskNova. Forge your destiny.</p>
        <div className="flex items-center gap-6">
          <a href="#" className="text-slate-500 hover:text-white transition-colors"><Code size={20} /></a>
          <a href="#" className="text-slate-500 hover:text-white transition-colors"><Layout size={20} /></a>
        </div>
      </footer>
    </div>
  );
}
