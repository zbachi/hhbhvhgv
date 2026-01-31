
import React from 'react';
import { ContentItem, ContentStatus, Platform } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TYPE_COLORS, STATUS_COLORS, PLATFORM_ICONS } from '../constants';

interface DashboardProps {
  items: ContentItem[];
  onItemClick: (item: ContentItem) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ items, onItemClick }) => {
  const stats = {
    total: items.length,
    planned: items.filter(i => i.status === ContentStatus.PLANNED).length,
    inProgress: items.filter(i => i.status === ContentStatus.IN_PROGRESS).length,
    done: items.filter(i => i.status === ContentStatus.DONE).length,
  };

  const platformData = Object.values(Platform).map(p => ({
    name: p,
    count: items.filter(i => i.platform === p).length
  })).filter(d => d.count > 0);

  const upcomingItems = items
    .filter(i => i.status !== ContentStatus.DONE)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5);

  const COLORS = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#3b82f6'];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-medium">Total Items</p>
          <h3 className="text-3xl font-bold mt-1">{stats.total}</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-medium">Planned</p>
          <h3 className="text-3xl font-bold mt-1 text-gray-700">{stats.planned}</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-medium">In Progress</p>
          <h3 className="text-3xl font-bold mt-1 text-sky-600">{stats.inProgress}</h3>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-medium">Completed</p>
          <h3 className="text-3xl font-bold mt-1 text-green-600">{stats.done}</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-6">Platform Distribution</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={platformData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {platformData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-6">Upcoming Deadlines</h3>
          <div className="space-y-4">
            {upcomingItems.length > 0 ? (
              upcomingItems.map(item => (
                <div 
                  key={item.id} 
                  onClick={() => onItemClick(item)}
                  className="p-4 rounded-xl border border-gray-50 bg-gray-50/50 hover:bg-gray-100 transition-all cursor-pointer group"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-white shadow-sm border border-gray-100">
                      {PLATFORM_ICONS[item.platform]} {item.platform}
                    </span>
                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${STATUS_COLORS[item.status]}`}>
                      {item.status}
                    </span>
                  </div>
                  <h4 className="font-semibold text-gray-800 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(item.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-400 py-10">No upcoming tasks. Time to brainstorm!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
