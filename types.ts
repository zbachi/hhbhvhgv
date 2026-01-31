
export enum ContentType {
  PHOTO = 'Photo',
  VIDEO = 'Video',
  REEL = 'Reel',
  TIKTOK = 'TikTok',
  CAROUSEL = 'Carousel',
  COMBO = 'Combo'
}

export enum ContentPack {
  STARTER = 'Starter',
  GROWTH = 'Growth',
  AD = 'Ad'
}

export enum Platform {
  INSTAGRAM = 'Instagram',
  TIKTOK = 'TikTok',
  FACEBOOK = 'Facebook',
  LINKEDIN = 'LinkedIn',
  TWITTER = 'Twitter'
}

export enum ContentStatus {
  PLANNED = 'Planned',
  IN_PROGRESS = 'In Progress',
  DONE = 'Done'
}

export interface SubTask {
  id: string;
  title: string;
  isCompleted: boolean;
}

export interface ContentItem {
  id: string;
  title: string;
  type: ContentType;
  pack: ContentPack;
  platform: Platform;
  date: string; // ISO String
  notes: string;
  status: ContentStatus;
  subTasks: SubTask[];
  mediaLinks: string[];
}

export interface ContentIdea {
  id: string;
  title: string;
  description: string;
  platform: Platform;
  suggestedType: ContentType;
}

export type ViewType = 'dashboard' | 'calendar' | 'list' | 'ideas';
