
import React, { useState, useEffect } from 'react';
import { ContentItem, ContentIdea, ViewType, ContentStatus, Platform, ContentType, ContentPack } from './types';
import { storage } from './utils/storage';
import Dashboard from './components/Dashboard';
import CalendarView from './components/CalendarView';
import ListView from './components/ListView';
import IdeaRepository from './components/IdeaRepository';
import ContentModal from './components/ContentModal';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [items, setItems] = useState<ContentItem[]>(storage.getItems());
  const [ideas, setIdeas] = useState<ContentIdea[]>(storage.getIdeas());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ContentItem | null>(null);
  const [initialDate, setInitialDate] = useState<string | undefined>(undefined);

  useEffect(() => {
    storage.saveItems(items);
  }, [items]);

  useEffect(() => {
    storage.saveIdeas(ideas);
  }, [ideas]);

  const handleAddItem = (item: ContentItem) => {
    if (editingItem) {
      setItems(items.map(i => i.id === item.id ? item : i));
    } else {
      setItems([item, ...items]);
    }
    setEditingItem(null);
  };

  const handleOpenEdit = (item: ContentItem) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  const handleDateClick = (date: Date) => {
    setEditingItem(null);
    setInitialDate(date.toISOString().split('T')[0]);
    setIsModalOpen(true);
  };

  const handleAddIdea = (idea: ContentIdea) => {
    setIdeas([idea, ...ideas]);
  };

  const convertIdeaToTask = (idea: ContentIdea) => {
    const newItem: ContentItem = {
      id: Math.random().toString(36).substr(2, 9),
      title: idea.title,
      type: idea.suggestedType,
      pack: ContentPack.STARTER,
      platform: idea.platform,
      date: new Date().toISOString(),
      notes: idea.description,
      status: ContentStatus.PLANNED,
      subTasks: [],
      mediaLinks: []
    };
    setItems([newItem, ...items]);
    setIdeas(ideas.filter(i => i.id !== idea.id));
    setActiveView('list');
    handleOpenEdit(newItem);
  };

  const handleStatusChange = (id: string, status: ContentStatus) => {
    setItems(items.map(i => i.id === id ? { ...i, status } : i));
  };

  const deleteIdea = (id: string) => {
    setIdeas(ideas.filter(i => i.id !== id));
  };

  const NavItem: React.FC<{ view: ViewType; label: string; icon: string }> = ({ view, label, icon }) => (
    <button
      onClick={() => setActiveView(view)}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-semibold ${
        activeView === view ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
      }`}
    >
      <span className="text-xl">{icon}</span>
      <span className="hidden md:inline">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-white border-b md:border-r border-gray-100 p-4 sticky top-0 md:h-screen z-40">
        <div className="flex items-center gap-3 mb-8 px-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
            S
          </div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight">Studio Planner</h1>
        </div>

        <nav className="flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0">
          <NavItem view="dashboard" label="Dashboard" icon="📊" />
          <NavItem view="calendar" label="Calendar" icon="🗓️" />
          <NavItem view="list" label="Content List" icon="📝" />
          <NavItem view="ideas" label="Idea Vault" icon="💡" />
        </nav>

        <div className="hidden md:block mt-auto pt-8">
          <button 
            onClick={() => { setEditingItem(null); setInitialDate(undefined); setIsModalOpen(true); }}
            className="w-full bg-indigo-50 text-indigo-600 py-3 rounded-xl font-bold hover:bg-indigo-100 transition-all border border-indigo-100 shadow-sm"
          >
            + Quick Plan
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 lg:p-12">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 capitalize">{activeView}</h2>
            <p className="text-gray-500">Manage your creative workflow with ease.</p>
          </div>
          <div className="flex items-center gap-3">
            <button 
              className="md:hidden w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-lg"
              onClick={() => { setEditingItem(null); setIsModalOpen(true); }}
            >
              +
            </button>
          </div>
        </header>

        <div className="max-w-7xl mx-auto">
          {activeView === 'dashboard' && <Dashboard items={items} onItemClick={handleOpenEdit} />}
          {activeView === 'calendar' && (
            <CalendarView 
              items={items} 
              onItemClick={handleOpenEdit} 
              onDateClick={handleDateClick} 
            />
          )}
          {activeView === 'list' && (
            <ListView 
              items={items} 
              onItemClick={handleOpenEdit} 
              onStatusChange={handleStatusChange} 
            />
          )}
          {activeView === 'ideas' && (
            <IdeaRepository 
              ideas={ideas} 
              onAddIdea={handleAddIdea} 
              onConvert={convertIdeaToTask}
              onDelete={deleteIdea}
            />
          )}
        </div>
      </main>

      {/* Footer Mobile Nav Placeholder / FAB can go here if needed */}
      
      <ContentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleAddItem}
        editingItem={editingItem}
        initialDate={initialDate}
      />
    </div>
  );
};

export default App;
