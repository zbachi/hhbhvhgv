
import { ContentItem, ContentIdea, ContentType, ContentPack, Platform, ContentStatus } from '../types';

const ITEMS_KEY = 'content_planner_items';
const IDEAS_KEY = 'content_planner_ideas';

const INITIAL_ITEMS: ContentItem[] = [
  {
    id: '1',
    title: 'Autumn Collection Teaser',
    type: ContentType.REEL,
    pack: ContentPack.GROWTH,
    platform: Platform.INSTAGRAM,
    date: new Date().toISOString(),
    notes: 'Focus on warm tones and transitions.',
    status: ContentStatus.IN_PROGRESS,
    subTasks: [
      { id: 'st1', title: 'Film B-roll', isCompleted: true },
      { id: 'st2', title: 'Edit transitions', isCompleted: false }
    ],
    mediaLinks: []
  },
  {
    id: '2',
    title: 'Product Showcase: Minimalist Watch',
    type: ContentType.PHOTO,
    pack: ContentPack.STARTER,
    platform: Platform.FACEBOOK,
    date: new Date(Date.now() + 86400000 * 2).toISOString(),
    notes: 'Clean background, natural light.',
    status: ContentStatus.PLANNED,
    subTasks: [],
    mediaLinks: []
  }
];

export const storage = {
  getItems: (): ContentItem[] => {
    const data = localStorage.getItem(ITEMS_KEY);
    return data ? JSON.parse(data) : INITIAL_ITEMS;
  },
  saveItems: (items: ContentItem[]) => {
    localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
  },
  getIdeas: (): ContentIdea[] => {
    const data = localStorage.getItem(IDEAS_KEY);
    return data ? JSON.parse(data) : [];
  },
  saveIdeas: (ideas: ContentIdea[]) => {
    localStorage.setItem(IDEAS_KEY, JSON.stringify(ideas));
  }
};
