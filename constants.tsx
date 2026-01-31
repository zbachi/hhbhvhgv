
import { ContentType, Platform, ContentStatus, ContentPack } from './types';

export const TYPE_COLORS: Record<ContentType, string> = {
  [ContentType.PHOTO]: 'bg-blue-100 text-blue-700 border-blue-200',
  [ContentType.VIDEO]: 'bg-purple-100 text-purple-700 border-purple-200',
  [ContentType.REEL]: 'bg-pink-100 text-pink-700 border-pink-200',
  [ContentType.TIKTOK]: 'bg-black text-white border-gray-800',
  [ContentType.CAROUSEL]: 'bg-amber-100 text-amber-700 border-amber-200',
  [ContentType.COMBO]: 'bg-emerald-100 text-emerald-700 border-emerald-200',
};

export const STATUS_COLORS: Record<ContentStatus, string> = {
  [ContentStatus.PLANNED]: 'bg-gray-100 text-gray-600',
  [ContentStatus.IN_PROGRESS]: 'bg-sky-100 text-sky-700',
  [ContentStatus.DONE]: 'bg-green-100 text-green-700',
};

export const PACK_COLORS: Record<ContentPack, string> = {
  [ContentPack.STARTER]: 'text-slate-500',
  [ContentPack.GROWTH]: 'text-indigo-600 font-medium',
  [ContentPack.AD]: 'text-rose-600 font-bold',
};

export const PLATFORM_ICONS: Record<Platform, string> = {
  [Platform.INSTAGRAM]: '📸',
  [Platform.TIKTOK]: '🎵',
  [Platform.FACEBOOK]: '👥',
  [Platform.LINKEDIN]: '💼',
  [Platform.TWITTER]: '🐦',
};
