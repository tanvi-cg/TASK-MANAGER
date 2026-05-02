import React from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { User, Bell, Shield, Palette, Save, Moon, Sun } from 'lucide-react';

export default function Settings() {
  const { user, setUser } = useAppContext();

  const handleSave = (e) => {
    e.preventDefault();
    // Notification for save
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-black mb-2 uppercase">Settings</h1>
        <p className="text-text-secondary">Configure your experience in the realm.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-2">
          {[
            { label: 'Profile', icon: User, active: true },
            { label: 'Notifications', icon: Bell, active: false },
            { label: 'Security', icon: Shield, active: false },
            { label: 'Appearance', icon: Palette, active: false },
          ].map((item, idx) => (
            <button 
              key={idx}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                item.active ? 'bg-primary/10 text-primary border border-primary/20' : 'text-text-secondary hover:bg-white/5'
              }`}
            >
              <item.icon size={20} />
              <span className="font-bold text-sm uppercase tracking-wider">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="md:col-span-2 space-y-6">
          <div className="glass-card p-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <User size={22} className="text-primary" />
              General Profile
            </h2>
            
            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-text-secondary uppercase tracking-widest mb-2">Adventurer Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-bg-dark border border-border-dark rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors"
                    value={user.name}
                    onChange={(e) => setUser({...user, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-text-secondary uppercase tracking-widest mb-2">Class</label>
                  <select className="w-full bg-bg-dark border border-border-dark rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors">
                    <option>Frontend Knight</option>
                    <option>Backend Wizard</option>
                    <option>Fullstack Paladin</option>
                    <option>Design Rogue</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-text-secondary uppercase tracking-widest mb-2">Biography</label>
                <textarea 
                  className="w-full bg-bg-dark border border-border-dark rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors h-32"
                  placeholder="Tell the realm about your journey..."
                />
              </div>

              <div className="pt-4 flex justify-end">
                <button type="submit" className="game-button-primary px-8 py-3 flex items-center gap-2">
                  <Save size={18} />
                  Save Changes
                </button>
              </div>
            </form>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Palette size={22} className="text-secondary" />
              Theme Settings
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-between p-4 bg-bg-dark border border-primary rounded-xl">
                <div className="flex items-center gap-3">
                  <Moon size={20} className="text-primary" />
                  <span className="font-bold text-sm">Midnight Glow</span>
                </div>
                <div className="w-4 h-4 bg-primary rounded-full" />
              </button>
              <button className="flex items-center justify-between p-4 bg-white/5 border border-border-dark rounded-xl opacity-50 hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-3">
                  <Sun size={20} className="text-yellow-500" />
                  <span className="font-bold text-sm">Light Realm</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
