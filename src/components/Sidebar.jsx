import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Trophy, 
  BarChart2, 
  Settings, 
  LogOut,
  Zap,
  Swords,
  Sun,
  Moon,
  Leaf,
  Flame
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Sidebar() {
  const { user, logout, theme, setTheme } = useAppContext();

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: CheckSquare, label: 'Quests', path: '/quests' },
    { icon: Trophy, label: 'Achievements', path: '/achievements' },
    { icon: BarChart2, label: 'Analytics', path: '/analytics' },
    { icon: Swords, label: 'Leaderboard', path: '/leaderboard' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-panel-dark border-r border-border-dark flex flex-col z-40 transition-all">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(14,165,233,0.4)]">
          <Zap className="text-white fill-white" size={24} />
        </div>
        <span className="text-xl font-black tracking-tighter neon-text">TASKNOVA</span>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
              ${isActive 
                ? 'bg-primary/10 text-primary border border-primary/20' 
                : 'text-text-secondary hover:bg-white/5 hover:text-text-primary'}
            `}
          >
            <item.icon size={20} className="transition-transform group-hover:scale-110" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-border-dark">
        <div className="bg-bg-dark/50 rounded-2xl p-4 mb-4 space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-black text-text-secondary uppercase tracking-widest">Experience</span>
              <span className="text-[10px] font-black text-primary">{user.xp}/{user.maxXp}</span>
            </div>
            <div className="h-2 bg-border-dark rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary shadow-[0_0_10px_rgba(14,165,233,0.5)] transition-all duration-1000"
                style={{ width: `${(user.xp / user.maxXp) * 100}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-black text-text-secondary uppercase tracking-widest">Energy (Mana)</span>
              <span className="text-[10px] font-black text-secondary">{user.mana}/{user.maxMana}</span>
            </div>
            <div className="h-2 bg-border-dark rounded-full overflow-hidden">
              <div 
                className="h-full bg-secondary shadow-[0_0_10px_rgba(168,85,247,0.5)] transition-all duration-1000"
                style={{ width: `${(user.mana / user.maxMana) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Theme Switcher */}
        <div className="flex items-center justify-between p-2 mb-4 bg-bg-dark/50 rounded-xl border border-border-dark">
          {[
            { id: 'cyberpunk', icon: Moon, color: 'text-primary' },
            { id: 'solaris', icon: Sun, color: 'text-warning' },
            { id: 'druid', icon: Leaf, color: 'text-accent' },
            { id: 'void', icon: Flame, color: 'text-danger' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => {
                console.log('Switching to theme:', t.id);
                setTheme(t.id);
              }}
              className={`flex-1 flex justify-center p-2.5 rounded-lg transition-all ${theme === t.id ? 'bg-white/10 ' + t.color : 'text-text-secondary hover:bg-white/5'}`}
              title={t.id.charAt(0).toUpperCase() + t.id.slice(1)}
            >
              <t.icon size={20} />
            </button>
          ))}
        </div>

        <button 
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:bg-danger/10 hover:text-danger transition-all group"
        >
          <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}
