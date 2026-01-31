
import React from 'react';
import { ContentItem, ContentType } from '../types';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import { TYPE_COLORS, PLATFORM_ICONS } from '../constants';

interface CalendarViewProps {
  items: ContentItem[];
  onItemClick: (item: ContentItem) => void;
  onDateClick: (date: Date) => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({ items, onItemClick, onDateClick }) => {
  const [currentMonth, setCurrentMonth] = React.useState(new Date());

  const days = eachDayOfInterval({
    start: startOfWeek(startOfMonth(currentMonth)),
    end: endOfWeek(endOfMonth(currentMonth)),
  });

  const getDayItems = (day: Date) => items.filter(item => isSameDay(new Date(item.date), day));

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-in fade-in duration-500">
      <div className="p-6 border-b flex items-center justify-between">
        <h3 className="text-xl font-bold text-gray-800">{format(currentMonth, 'MMMM yyyy')}</h3>
        <div className="flex gap-2">
          <button 
            onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button 
            onClick={() => setCurrentMonth(new Date())}
            className="px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors text-sm font-semibold"
          >
            Today
          </button>
          <button 
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 border-b bg-gray-50/50">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider border-r last:border-r-0">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 border-l">
        {days.map((day, idx) => {
          const dayItems = getDayItems(day);
          const isSelectedMonth = isSameMonth(day, currentMonth);
          const isToday = isSameDay(day, new Date());

          return (
            <div 
              key={idx} 
              className={`min-h-[140px] p-2 border-r border-b relative hover:bg-gray-50/50 transition-all ${!isSelectedMonth ? 'bg-gray-50/30' : ''} group`}
              onClick={() => onDateClick(day)}
            >
              <div className="flex justify-between items-start mb-2">
                <span className={`text-sm font-bold w-7 h-7 flex items-center justify-center rounded-full transition-all ${
                  isToday ? 'bg-indigo-600 text-white shadow-md' : isSelectedMonth ? 'text-gray-700' : 'text-gray-300'
                }`}>
                  {format(day, 'd')}
                </span>
                <button 
                  className="opacity-0 group-hover:opacity-100 p-1 hover:bg-indigo-50 text-indigo-600 rounded transition-all"
                  title="Quick Add"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                </button>
              </div>

              <div className="space-y-1">
                {dayItems.slice(0, 3).map(item => (
                  <div 
                    key={item.id}
                    onClick={(e) => { e.stopPropagation(); onItemClick(item); }}
                    className={`text-[10px] p-1.5 rounded border shadow-sm truncate cursor-pointer transition-transform hover:scale-105 active:scale-95 ${TYPE_COLORS[item.type]}`}
                  >
                    {PLATFORM_ICONS[item.platform]} {item.title}
                  </div>
                ))}
                {dayItems.length > 3 && (
                  <div className="text-[10px] text-gray-400 font-bold px-1">
                    + {dayItems.length - 3} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarView;
