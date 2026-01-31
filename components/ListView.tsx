
import React, { useState } from 'react';
import { ContentItem, ContentType, Platform, ContentStatus, ContentPack } from '../types';
import { TYPE_COLORS, STATUS_COLORS, PLATFORM_ICONS, PACK_COLORS } from '../constants';

interface ListViewProps {
  items: ContentItem[];
  onItemClick: (item: ContentItem) => void;
  onStatusChange: (id: string, status: ContentStatus) => void;
}

const ListView: React.FC<ListViewProps> = ({ items, onItemClick, onStatusChange }) => {
  const [filter, setFilter] = useState<Platform | 'All'>('All');
  const [sort, setSort] = useState<'date' | 'title'>('date');

  const filteredItems = items
    .filter(i => filter === 'All' || i.platform === filter)
    .sort((a, b) => {
      if (sort === 'date') return new Date(a.date).getTime() - new Date(b.date).getTime();
      return a.title.localeCompare(b.title);
    });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0 w-full sm:w-auto">
          {['All', ...Object.values(Platform)].map(p => (
            <button
              key={p}
              onClick={() => setFilter(p as any)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${filter === p ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {p === 'All' ? 'All Platforms' : `${PLATFORM_ICONS[p as Platform]} ${p}`}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-gray-400">Sort:</span>
          <select 
            value={sort}
            onChange={e => setSort(e.target.value as any)}
            className="text-xs font-bold bg-transparent outline-none cursor-pointer text-indigo-600"
          >
            <option value="date">Date</option>
            <option value="title">Title</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b">
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Content</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Platform</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredItems.map(item => (
                <tr 
                  key={item.id} 
                  className="hover:bg-gray-50/50 transition-all cursor-pointer group"
                  onClick={() => onItemClick(item)}
                >
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors">{item.title}</span>
                      <span className={`text-[10px] uppercase font-bold tracking-tight ${PACK_COLORS[item.pack]}`}>
                        {item.pack} Pack
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-600">{PLATFORM_ICONS[item.platform]} {item.platform}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] px-2 py-1 rounded font-bold uppercase ${TYPE_COLORS[item.type]}`}>
                      {item.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-600">{new Date(item.date).toLocaleDateString()}</span>
                  </td>
                  <td className="px-6 py-4" onClick={e => e.stopPropagation()}>
                    <select
                      value={item.status}
                      onChange={e => onStatusChange(item.id, e.target.value as ContentStatus)}
                      className={`text-[10px] font-bold uppercase px-3 py-1.5 rounded-lg border-none focus:ring-0 cursor-pointer ${STATUS_COLORS[item.status]}`}
                    >
                      {Object.values(ContentStatus).map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredItems.length === 0 && (
            <div className="py-20 text-center text-gray-400">
              No items found matching the filter.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ListView;
