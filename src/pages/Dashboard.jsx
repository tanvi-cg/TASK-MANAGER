import React from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { 
  Zap, 
  Target, 
  Trophy, 
  Flame, 
  ArrowUpRight,
  Plus,
  CheckCircle2,
  Star
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const chartData = [
  { name: 'Mon', tasks: 3 },
  { name: 'Tue', tasks: 5 },
  { name: 'Wed', tasks: 2 },
  { name: 'Thu', tasks: 8 },
  { name: 'Fri', tasks: 4 },
  { name: 'Sat', tasks: 6 },
  { name: 'Sun', tasks: 9 },
];

export default function Dashboard() {
  const { user, tasks, completeTask } = useAppContext();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  const activeQuests = tasks.filter(t => !t.completed).slice(0, 3);

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black tracking-tight mb-2">
            Welcome Back, <span className="neon-text uppercase">{user.name}</span>
          </h1>
          <p className="text-text-secondary">Your productivity realm is thriving. Ready for today's quests?</p>
        </div>
        <button className="game-button-primary flex items-center gap-2">
          <Plus size={20} />
          <span>New Quest</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Hero Profile Card */}
        <motion.div variants={itemVariants} className="lg:col-span-2 glass-card p-8 flex flex-col md:flex-row items-center gap-8 border-primary/20 relative overflow-hidden group">
          <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-20 transition-opacity">
            <img 
              src="/Users/tanvichoudhary/.gemini/antigravity/brain/11829310-4e20-446c-92c1-a1178a8d1869/tasknova_hero_banner_png_1777199158767.png" 
              className="w-full h-full object-cover grayscale"
              alt=""
            />
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors z-1" />
          
          <div className="relative">
            <div className="w-24 h-24 rounded-2xl bg-bg-dark border-2 border-primary/50 flex items-center justify-center shadow-[0_0_20px_rgba(14,165,233,0.3)]">
              <Zap size={48} className="text-primary fill-primary/20" />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-primary text-white text-[10px] font-black px-2 py-1 rounded border-2 border-bg-dark">
              LVL {user.level}
            </div>
          </div>
          
          <div className="flex-1 space-y-4">
            <div>
              <div className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-1">Character Class: {user.class}</div>
              <h2 className="text-2xl font-black">{user.name}</h2>
            </div>
            
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-[10px] font-bold mb-1">
                  <span className="text-text-secondary uppercase">Experience</span>
                  <span className="text-primary">{user.xp} / {user.maxXp} XP</span>
                </div>
                <div className="h-1.5 bg-bg-dark rounded-full overflow-hidden border border-white/5">
                  <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${(user.xp / user.maxXp) * 100}%` }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] font-bold mb-1">
                  <span className="text-text-secondary uppercase">Energy</span>
                  <span className="text-secondary">{user.mana} / {user.maxMana} MP</span>
                </div>
                <div className="h-1.5 bg-bg-dark rounded-full overflow-hidden border border-white/5">
                  <div className="h-full bg-secondary transition-all duration-1000" style={{ width: `${(user.mana / user.maxMana) * 100}%` }} />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Small Stat Cards */}
        <div className="lg:col-span-2 grid grid-cols-2 gap-4">
          {[
            { label: 'Daily Streak', value: user.streak, sub: 'Days', icon: Flame, color: 'text-orange-500' },
            { label: 'Total XP', value: user.stats.totalXp, sub: 'All Time', icon: Target, color: 'text-secondary' },
            { label: 'Achievements', value: user.badges.length, sub: 'Unlocked', icon: Trophy, color: 'text-accent' },
            { label: 'Focus Score', value: '9.2', sub: 'Excellent', icon: Star, color: 'text-yellow-500' },
          ].map((stat, idx) => (
            <motion.div key={idx} variants={itemVariants} className="glass-card p-4 flex flex-col items-center justify-center text-center border-white/5 hover:border-white/10 transition-colors">
              <stat.icon size={20} className={`${stat.color} mb-2`} />
              <div className="text-xl font-black">{stat.value}</div>
              <div className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Analytics Chart */}
        <motion.div variants={itemVariants} className="lg:col-span-2 glass-card p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <BarChart2 size={22} className="text-primary" />
              Productivity Evolution
            </h2>
            <select className="bg-bg-dark border border-border-dark text-xs rounded-lg px-3 py-1.5 outline-none focus:border-primary">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#64748b" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#64748b" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    border: '1px solid #334155', 
                    borderRadius: '8px',
                    fontSize: '12px'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="tasks" 
                  stroke="#0ea5e9" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorTasks)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Active Quests */}
        <motion.div variants={itemVariants} className="glass-card p-8 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Swords size={22} className="text-secondary" />
              Active Quests
            </h2>
            <button className="text-xs text-secondary hover:underline font-bold uppercase tracking-widest">View All</button>
          </div>

          <div className="space-y-4 flex-1">
            {activeQuests.length > 0 ? (
              activeQuests.map((task) => (
                <div key={task.id} className="bg-bg-dark/50 border border-border-dark p-4 rounded-xl group hover:border-secondary/50 transition-all cursor-pointer">
                  <div className="flex items-start justify-between mb-3">
                    <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded border ${
                      task.difficulty === 'hard' ? 'border-danger/30 text-danger bg-danger/5' :
                      task.difficulty === 'medium' ? 'border-warning/30 text-warning bg-warning/5' :
                      'border-accent/30 text-accent bg-accent/5'
                    }`}>
                      {task.difficulty}
                    </span>
                    <button 
                      onClick={() => completeTask(task.id)}
                      className="text-text-secondary hover:text-accent transition-colors"
                    >
                      <CheckCircle2 size={20} />
                    </button>
                  </div>
                  <h3 className="font-bold text-sm mb-1 line-clamp-1">{task.title}</h3>
                  <div className="flex items-center gap-2 text-[10px] text-text-secondary">
                    <span>Exp reward: {task.difficulty === 'hard' ? 50 : task.difficulty === 'medium' ? 25 : 10} XP</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-border-dark rounded-2xl">
                <div className="w-12 h-12 bg-bg-dark rounded-full flex items-center justify-center mb-3">
                  <Plus className="text-text-secondary" />
                </div>
                <p className="text-sm text-text-secondary font-medium">No active quests. Time to start a new adventure!</p>
              </div>
            )}
          </div>
          
          <button className="game-button-secondary w-full mt-6 flex items-center justify-center gap-2">
            <span>Marketplace</span>
            <ArrowUpRight size={16} />
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}

// Sub-components used
function BarChart2({ size, className }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>;
}

function Swords({ size, className }) {
  return <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" y1="19" x2="19" y2="13"/><line x1="16" y1="16" x2="20" y2="20"/><line x1="19" y1="21" x2="20" y2="20"/><polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"/><line x1="5" y1="14" x2="9" y2="18"/><line x1="7" y1="17" x2="4" y2="20"/><line x1="3" y1="19" x2="4" y2="20"/></svg>;
}
