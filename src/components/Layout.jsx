import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useAppContext } from '../context/AppContext';
import { Bell, Search, User as UserIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import LevelUpModal from './LevelUpModal';

export default function Layout() {
  const { user, notifications, showLevelUpModal, setShowLevelUpModal } = useAppContext();

  if (!user.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex min-h-screen bg-bg-dark text-text-primary">
      <Sidebar />
      
      <main className="flex-1 ml-64 min-h-screen relative">
        {/* Top Navbar */}
        <header className="h-16 border-b border-border-dark bg-bg-dark/50 backdrop-blur-md sticky top-0 z-30 px-8 flex items-center justify-between">
          <div className="flex items-center gap-4 bg-panel-dark/50 border border-border-dark px-4 py-2 rounded-xl w-96 group focus-within:border-primary/50 transition-all">
            <Search size={18} className="text-text-secondary group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search quests, skills, or items..." 
              className="bg-transparent border-none outline-none text-sm w-full"
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="relative cursor-pointer hover:text-primary transition-colors">
              <Bell size={22} />
              {notifications.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-danger rounded-full text-[10px] flex items-center justify-center font-bold text-white border-2 border-bg-dark">
                  {notifications.length}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 pl-6 border-l border-border-dark">
              <div className="text-right">
                <div className="text-sm font-bold">{user.name}</div>
                <div className="text-[10px] text-text-secondary font-bold uppercase tracking-widest">Knight of Code</div>
              </div>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary p-0.5 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                <div className="w-full h-full rounded-[10px] bg-bg-dark flex items-center justify-center overflow-hidden">
                  <UserIcon size={24} className="text-text-secondary" />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8 pb-20">
          <Outlet />
        </div>

        {/* Celebration Overlay */}
        <LevelUpModal 
          isOpen={showLevelUpModal} 
          level={user.level} 
          onClose={() => setShowLevelUpModal(false)} 
        />

        {/* Notifications Overlay */}
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
          <AnimatePresence>
            {notifications.map((notif) => (
              <motion.div
                key={notif.id}
                initial={{ opacity: 0, x: 50, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                className="pointer-events-auto min-w-[300px] glass-card p-4 border-l-4 border-l-primary shadow-2xl"
              >
                <div className="font-bold text-sm text-primary mb-1">{notif.title}</div>
                <div className="text-xs text-text-secondary">{notif.message}</div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
