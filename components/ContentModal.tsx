
import React, { useState, useEffect } from 'react';
import { ContentItem, ContentType, ContentPack, Platform, ContentStatus, SubTask } from '../types';

interface ContentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: ContentItem) => void;
  editingItem?: ContentItem | null;
  initialDate?: string;
}

const ContentModal: React.FC<ContentModalProps> = ({ isOpen, onClose, onSave, editingItem, initialDate }) => {
  const [formData, setFormData] = useState<Partial<ContentItem>>({
    title: '',
    type: ContentType.PHOTO,
    pack: ContentPack.STARTER,
    platform: Platform.INSTAGRAM,
    date: initialDate || new Date().toISOString().split('T')[0],
    notes: '',
    status: ContentStatus.PLANNED,
    subTasks: [],
    mediaLinks: []
  });

  const [newSubTask, setNewSubTask] = useState('');

  useEffect(() => {
    if (editingItem) {
      setFormData({
        ...editingItem,
        date: new Date(editingItem.date).toISOString().split('T')[0]
      });
    } else {
      setFormData({
        title: '',
        type: ContentType.PHOTO,
        pack: ContentPack.STARTER,
        platform: Platform.INSTAGRAM,
        date: initialDate || new Date().toISOString().split('T')[0],
        notes: '',
        status: ContentStatus.PLANNED,
        subTasks: [],
        mediaLinks: []
      });
    }
  }, [editingItem, initialDate, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!formData.title) return alert('Title is required');
    onSave({
      ...formData as ContentItem,
      id: editingItem?.id || Math.random().toString(36).substr(2, 9),
      date: new Date(formData.date!).toISOString()
    });
    onClose();
  };

  const addSubTask = () => {
    if (!newSubTask.trim()) return;
    const task: SubTask = {
      id: Math.random().toString(36).substr(2, 9),
      title: newSubTask,
      isCompleted: false
    };
    setFormData(prev => ({ ...prev, subTasks: [...(prev.subTasks || []), task] }));
    setNewSubTask('');
  };

  const toggleSubTask = (id: string) => {
    setFormData(prev => ({
      ...prev,
      subTasks: prev.subTasks?.map(st => st.id === id ? { ...st, isCompleted: !st.isCompleted } : st)
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="p-6 border-b flex justify-between items-center sticky top-0 bg-white z-10">
          <h2 className="text-xl font-bold text-gray-800">
            {editingItem ? 'Edit Content' : 'Plan New Content'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Content Title</label>
            <input
              type="text"
              className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              placeholder="Enter title or content idea..."
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Type</label>
              <select
                className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                value={formData.type}
                onChange={e => setFormData({ ...formData, type: e.target.value as ContentType })}
              >
                {Object.values(ContentType).map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Platform</label>
              <select
                className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                value={formData.platform}
                onChange={e => setFormData({ ...formData, platform: e.target.value as Platform })}
              >
                {Object.values(Platform).map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Content Pack</label>
              <select
                className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                value={formData.pack}
                onChange={e => setFormData({ ...formData, pack: e.target.value as ContentPack })}
              >
                {Object.values(ContentPack).map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-700">Date</label>
              <input
                type="date"
                className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                value={formData.date}
                onChange={e => setFormData({ ...formData, date: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Status</label>
            <div className="flex gap-2">
              {Object.values(ContentStatus).map(s => (
                <button
                  key={s}
                  onClick={() => setFormData({ ...formData, status: s })}
                  className={`flex-1 py-2 px-4 rounded-xl border text-sm transition-all ${formData.status === s ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Sub-Tasks / Production Steps</label>
            <div className="flex gap-2">
              <input
                type="text"
                className="flex-1 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="Add a step..."
                value={newSubTask}
                onChange={e => setNewSubTask(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addSubTask()}
              />
              <button
                onClick={addSubTask}
                className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-100 font-bold"
              >
                +
              </button>
            </div>
            <div className="space-y-2 mt-2">
              {formData.subTasks?.map(st => (
                <div key={st.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                  <input
                    type="checkbox"
                    checked={st.isCompleted}
                    onChange={() => toggleSubTask(st.id)}
                    className="w-4 h-4 rounded text-indigo-600"
                  />
                  <span className={`text-sm ${st.isCompleted ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                    {st.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700">Notes & Inspiration Links</label>
            <textarea
              className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none h-32"
              placeholder="Capture hooks, captions, or reference links..."
              value={formData.notes}
              onChange={e => setFormData({ ...formData, notes: e.target.value })}
            />
          </div>
        </div>

        <div className="p-6 border-t flex gap-3 sticky bottom-0 bg-white">
          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-all font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-3 px-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all font-bold shadow-lg shadow-indigo-200"
          >
            {editingItem ? 'Save Changes' : 'Create Content'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContentModal;
