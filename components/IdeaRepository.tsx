
import React, { useState } from 'react';
import { ContentIdea, Platform, ContentType } from '../types';
import { generateContentIdeas } from '../geminiService';
import { PLATFORM_ICONS, TYPE_COLORS } from '../constants';

interface IdeaRepositoryProps {
  ideas: ContentIdea[];
  onAddIdea: (idea: ContentIdea) => void;
  onConvert: (idea: ContentIdea) => void;
  onDelete: (id: string) => void;
}

const IdeaRepository: React.FC<IdeaRepositoryProps> = ({ ideas, onAddIdea, onConvert, onDelete }) => {
  const [topic, setTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setIsGenerating(true);
    const newIdeas = await generateContentIdeas(topic);
    newIdeas.forEach(onAddIdea);
    setTopic('');
    setIsGenerating(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 rounded-3xl text-white shadow-xl">
        <h2 className="text-2xl font-bold mb-2">Content Idea Lab 🧠</h2>
        <p className="text-indigo-100 mb-6 max-w-lg">Stuck for ideas? Enter a topic or niche and let our creative engine spark some inspiration for you.</p>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <input 
            type="text" 
            placeholder="e.g., 'Minimalist Interior Design Tips' or 'Healthy Breakfast Routine'..."
            className="flex-1 px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-white/50 outline-none focus:bg-white/20 transition-all"
            value={topic}
            onChange={e => setTopic(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleGenerate()}
          />
          <button 
            onClick={handleGenerate}
            disabled={isGenerating || !topic.trim()}
            className="px-8 py-3 bg-white text-indigo-600 rounded-2xl font-bold hover:shadow-lg hover:bg-indigo-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[160px]"
          >
            {isGenerating ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                Thinking...
              </div>
            ) : 'Generate Ideas'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ideas.map(idea => (
          <div key={idea.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs font-bold px-2 py-1 rounded bg-gray-50 border border-gray-100">
                {PLATFORM_ICONS[idea.platform]} {idea.platform}
              </span>
              <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded ${TYPE_COLORS[idea.suggestedType]}`}>
                {idea.suggestedType}
              </span>
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2 leading-tight">{idea.title}</h3>
            <p className="text-sm text-gray-600 flex-1">{idea.description}</p>
            <div className="mt-6 flex gap-3">
              <button 
                onClick={() => onConvert(idea)}
                className="flex-1 py-2 px-4 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 transition-all"
              >
                Plan Content
              </button>
              <button 
                onClick={() => onDelete(idea.id)}
                className="p-2 border border-gray-200 rounded-xl hover:bg-rose-50 hover:border-rose-200 text-gray-400 hover:text-rose-600 transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </div>
          </div>
        ))}
        {ideas.length === 0 && !isGenerating && (
          <div className="col-span-full py-20 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💡</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Your Idea Vault is empty</h3>
            <p className="text-gray-500">Use the generator above to spark your next viral hit.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default IdeaRepository;
