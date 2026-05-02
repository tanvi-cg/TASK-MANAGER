import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('tasknova_user');
    return saved ? JSON.parse(saved) : {
      name: 'Adventurer',
      class: 'Knight',
      level: 1,
      xp: 0,
      maxXp: 100,
      mana: 50,
      maxMana: 100,
      streak: 0,
      lastActive: null,
      badges: [],
      stats: {
        completedTasks: 0,
        totalXp: 0,
        dailyHistory: {} // date: count
      },
      isAuthenticated: false
    };
  });

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasknova_tasks');
    const defaults = [
      { id: 1, title: 'Master React Context', difficulty: 'hard', rarity: 'epic', category: 'coding', completed: false, createdAt: new Date().toISOString() },
      { id: 2, title: 'Design System Polish', difficulty: 'medium', rarity: 'rare', category: 'design', completed: false, createdAt: new Date().toISOString() },
      { id: 3, title: 'Morning Ritual', difficulty: 'easy', rarity: 'common', category: 'health', completed: true, createdAt: new Date().toISOString() },
      { id: 4, title: 'Refactor Auth Logic', difficulty: 'hard', rarity: 'legendary', category: 'coding', completed: false, createdAt: new Date().toISOString() },
    ];
    return saved ? JSON.parse(saved) : defaults;
  });

  const [notifications, setNotifications] = useState([]);
  const [showLevelUpModal, setShowLevelUpModal] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('tasknova_theme') || 'cyberpunk');

  // Persist state
  useEffect(() => {
    localStorage.setItem('tasknova_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('tasknova_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('tasknova_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  const addNotification = (notif) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, ...notif }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  };

  const calculateXp = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'easy': return 10;
      case 'medium': return 25;
      case 'hard': return 50;
      default: return 10;
    }
  };

  const addXp = (amount) => {
    setUser(prev => {
      let newXp = prev.xp + amount;
      let newLevel = prev.level;
      let newMaxXp = prev.maxXp;
      let leveledUp = false;

      while (newXp >= newMaxXp) {
        newXp -= newMaxXp;
        newLevel += 1;
        newMaxXp = Math.floor(newMaxXp * 1.5);
        leveledUp = true;
      }

      if (leveledUp) {
        setShowLevelUpModal(true);
        addNotification({
          title: 'LEVEL UP!',
          message: `Congratulations! You've reached Level ${newLevel}!`,
          type: 'success'
        });
      }

      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        maxXp: newMaxXp,
        mana: Math.min(prev.maxMana, prev.mana + Math.floor(amount / 2)),
        stats: {
          ...prev.stats,
          totalXp: prev.stats.totalXp + amount
        }
      };
    });
  };

  const completeTask = (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task || task.completed) return;

    const xpGained = calculateXp(task.difficulty);
    
    setTasks(prev => prev.map(t => 
      t.id === taskId ? { ...t, completed: true, completedAt: new Date().toISOString() } : t
    ));

    addXp(xpGained);

    // Update daily history and streak
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    
    setUser(prev => {
      let newStreak = prev.streak;
      const lastActiveDate = prev.lastActive ? prev.lastActive.split('T')[0] : null;
      
      if (lastActiveDate === yesterday) {
        if (!prev.stats.dailyHistory[today]) {
          newStreak += 1;
        }
      } else if (lastActiveDate !== today) {
        newStreak = 1;
      }

      return {
        ...prev,
        streak: newStreak,
        lastActive: new Date().toISOString(),
        stats: {
          ...prev.stats,
          completedTasks: prev.stats.completedTasks + 1,
          dailyHistory: {
            ...prev.stats.dailyHistory,
            [today]: (prev.stats.dailyHistory[today] || 0) + 1
          }
        }
      };
    });

    addNotification({
      title: 'Quest Completed!',
      message: `You earned ${xpGained} XP for completing: ${task.title}`,
      type: 'info'
    });

    checkBadges();
  };

  const checkBadges = () => {
    // Basic badge logic
    setUser(prev => {
      const newBadges = [...prev.badges];
      const stats = prev.stats;
      
      const badgeList = [
        { id: 'first_quest', name: 'Initiate', description: 'Complete your first task', condition: stats.completedTasks >= 1 },
        { id: 'ten_tasks', name: 'Productivity Pro', description: 'Complete 10 tasks', condition: stats.completedTasks >= 10 },
        { id: 'streak_3', name: 'Consistent', description: 'Maintain a 3-day streak', condition: prev.streak >= 3 },
      ];

      let badgeAdded = false;
      badgeList.forEach(b => {
        if (b.condition && !newBadges.find(nb => nb.id === b.id)) {
          newBadges.push({ ...b, unlockedAt: new Date().toISOString() });
          badgeAdded = true;
          addNotification({
            title: 'Badge Unlocked!',
            message: `You've earned the "${b.name}" badge!`,
            type: 'reward'
          });
        }
      });

      return badgeAdded ? { ...prev, badges: newBadges } : prev;
    });
  };

  const login = (name) => {
    setUser(prev => ({ ...prev, name, isAuthenticated: true }));
  };

  const logout = () => {
    setUser(prev => ({ ...prev, isAuthenticated: false }));
  };

  return (
    <AppContext.Provider value={{
      user, setUser,
      tasks, setTasks,
      notifications,
      completeTask,
      login,
      logout,
      addNotification,
      addXp,
      showLevelUpModal,
      setShowLevelUpModal,
      theme,
      setTheme
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
