import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { 
  Plus, 
  Search, 
  Filter, 
  Trash2, 
  CheckCircle2, 
  Clock,
  AlertCircle,
  Tag
} from 'lucide-react';

export default function Quests() {
  const { tasks, setTasks, completeTask } = useAppContext();
  const [isAdding, setIsAdding] = useState(false);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [newTask, setNewTask] = useState({ title: '', difficulty: 'medium', rarity: 'common', category: 'work' });

  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' ? true : (filter === 'completed' ? t.completed : !t.completed);
    return matchesSearch && matchesFilter;
  });

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;
    
    const task = {
      id: Date.now(),
      ...newTask,
      completed: false,
      createdAt: new Date().toISOString()
    };
    
    setTasks([task, ...tasks]);
    setNewTask({ title: '', difficulty: 'medium', category: 'work' });
    setIsAdding(false);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black mb-2">QUEST LOG</h1>
          <p className="text-text-secondary">Manage your missions and claim rewards.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="game-button-primary flex items-center justify-center gap-2"
        >
          <Plus size={20} />
          <span>New Mission</span>
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 items-center bg-panel-dark/30 p-4 rounded-2xl border border-border-dark/50">
        <div className="flex-1 flex items-center gap-3 bg-bg-dark border border-border-dark px-4 py-2 rounded-xl w-full group focus-within:border-primary/50 transition-all">
          <Search size={18} className="text-text-secondary" />
          <input 
            type="text" 
            placeholder="Search missions..." 
            className="bg-transparent border-none outline-none text-sm w-full"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <Filter size={18} className="text-text-secondary ml-2" />
          <select 
            className="bg-bg-dark border border-border-dark text-sm rounded-xl px-4 py-2 outline-none focus:border-primary w-full md:w-auto"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All Missions</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filteredTasks.map((task) => (
            <motion.div
              key={task.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`glass-card p-6 group transition-all border-l-4 ${
                task.completed ? 'border-l-accent opacity-60' : 
                (task.rarity === 'legendary' ? 'border-l-rarity-legendary shadow-[0_0_20px_rgba(245,158,11,0.15)]' : 
                 task.rarity === 'epic' ? 'border-l-rarity-epic' : 
                 task.rarity === 'rare' ? 'border-l-rarity-rare' : 'border-l-rarity-common')
              }`}
            >
              <div className="flex items-center gap-6">
                <button 
                  onClick={() => completeTask(task.id)}
                  disabled={task.completed}
                  className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                    task.completed ? 'bg-accent border-accent text-white' : 'border-border-dark hover:border-primary group-hover:scale-110'
                  }`}
                >
                  {task.completed && <CheckCircle2 size={18} />}
                </button>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className={`font-bold text-lg ${task.completed ? 'line-through text-text-secondary' : ''}`}>
                      {task.title}
                    </h3>
                    <div className="flex gap-2">
                      <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded border ${
                        task.difficulty === 'hard' ? 'border-danger/30 text-danger' :
                        task.difficulty === 'medium' ? 'border-warning/30 text-warning' :
                        'border-primary/30 text-primary'
                      }`}>
                        {task.difficulty}
                      </span>
                      <span className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded border ${
                        task.rarity === 'legendary' ? 'border-rarity-legendary/50 text-rarity-legendary bg-rarity-legendary/5' :
                        task.rarity === 'epic' ? 'border-rarity-epic/50 text-rarity-epic bg-rarity-epic/5' :
                        task.rarity === 'rare' ? 'border-rarity-rare/50 text-rarity-rare bg-rarity-rare/5' :
                        'border-rarity-common/50 text-rarity-common bg-rarity-common/5'
                      }`}>
                        {task.rarity}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-text-secondary">
                    <div className="flex items-center gap-1">
                      <Tag size={14} />
                      <span className="capitalize">{task.category}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>Created {new Date(task.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => deleteTask(task.id)}
                    className="p-2 text-text-secondary hover:text-danger transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredTasks.length === 0 && (
          <div className="text-center py-20 bg-panel-dark/10 rounded-3xl border-2 border-dashed border-border-dark">
            <AlertCircle size={48} className="mx-auto text-text-secondary mb-4 opacity-20" />
            <p className="text-text-secondary font-bold uppercase tracking-widest">No missions found in this sector</p>
          </div>
        )}
      </div>

      {/* Add Task Modal */}
      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAdding(false)}
              className="absolute inset-0 bg-bg-dark/80 backdrop-blur-sm" 
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative glass-card p-8 w-full max-w-lg shadow-[0_0_50px_rgba(0,0,0,0.5)] border-primary/20"
            >
              <h2 className="text-2xl font-black mb-6">NEW MISSION</h2>
              <form onSubmit={handleAddTask} className="space-y-6">
                <div>
                  <label className="block text-xs font-bold text-text-secondary uppercase tracking-widest mb-2">Mission Name</label>
                  <input 
                    autoFocus
                    type="text" 
                    className="w-full bg-bg-dark border border-border-dark rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors"
                    placeholder="Enter mission title..."
                    value={newTask.title}
                    onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-text-secondary uppercase tracking-widest mb-2">Difficulty</label>
                    <select 
                      className="w-full bg-bg-dark border border-border-dark rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors"
                      value={newTask.difficulty}
                      onChange={(e) => setNewTask({...newTask, difficulty: e.target.value})}
                    >
                      <option value="easy">Easy (10 XP)</option>
                      <option value="medium">Medium (25 XP)</option>
                      <option value="hard">Hard (50 XP)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-text-secondary uppercase tracking-widest mb-2">Sector</label>
                    <select 
                      className="w-full bg-bg-dark border border-border-dark rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors"
                      value={newTask.category}
                      onChange={(e) => setNewTask({...newTask, category: e.target.value})}
                    >
                      <option value="work">Work</option>
                      <option value="personal">Personal</option>
                      <option value="coding">Coding</option>
                      <option value="health">Health</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-text-secondary uppercase tracking-widest mb-2">Rarity</label>
                    <select 
                      className="w-full bg-bg-dark border border-border-dark rounded-xl px-4 py-3 outline-none focus:border-primary transition-colors"
                      value={newTask.rarity}
                      onChange={(e) => setNewTask({...newTask, rarity: e.target.value})}
                    >
                      <option value="common">Common</option>
                      <option value="rare">Rare</option>
                      <option value="epic">Epic</option>
                      <option value="legendary">Legendary</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button 
                    type="button" 
                    onClick={() => setIsAdding(false)}
                    className="flex-1 game-button-secondary py-3"
                  >
                    Abort
                  </button>
                  <button 
                    type="submit" 
                    className="flex-1 game-button-primary py-3"
                  >
                    Initialize
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
