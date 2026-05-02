import React from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { BarChart2, PieChart as PieChartIcon, Activity, TrendingUp } from 'lucide-react';

export default function Analytics() {
  const { user } = useAppContext();

  const taskData = [
    { name: 'Mon', completed: 4 },
    { name: 'Tue', completed: 7 },
    { name: 'Wed', completed: 3 },
    { name: 'Thu', completed: 9 },
    { name: 'Fri', completed: 5 },
    { name: 'Sat', completed: 2 },
    { name: 'Sun', completed: 6 },
  ];

  const categoryData = [
    { name: 'Coding', value: 45 },
    { name: 'Work', value: 30 },
    { name: 'Personal', value: 15 },
    { name: 'Health', value: 10 },
  ];

  const COLORS = ['#0ea5e9', '#a855f7', '#22c55e', '#ef4444'];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-black mb-2 uppercase">Neural Analytics</h1>
        <p className="text-text-secondary">Deep performance metrics and productivity insights.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weekly Progress */}
        <div className="glass-card p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Activity size={22} className="text-primary" />
              Weekly Output
            </h2>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={taskData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: '#1e293b'}}
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }} 
                />
                <Bar dataKey="completed" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sector Distribution */}
        <div className="glass-card p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <PieChartIcon size={22} className="text-secondary" />
              Sector Distribution
            </h2>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-6 mt-4">
            {categoryData.map((entry, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                <span className="text-xs font-bold text-text-secondary uppercase">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Advanced Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Completion Rate', value: '87%', trend: '+12%', icon: TrendingUp },
          { label: 'Avg Daily XP', value: '340', trend: '+5%', icon: BarChart2 },
          { label: 'Focus Score', value: '9.2', trend: '+0.4', icon: Activity },
        ].map((stat, idx) => (
          <div key={idx} className="glass-card p-6 border-white/5">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-bg-dark rounded-lg text-primary">
                <stat.icon size={20} />
              </div>
              <span className="text-xs font-bold text-accent">{stat.trend}</span>
            </div>
            <div className="text-xs font-bold text-text-secondary uppercase tracking-widest mb-1">{stat.label}</div>
            <div className="text-3xl font-black">{stat.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
