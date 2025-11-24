export enum View {
  LANDING = 'LANDING',
  DASHBOARD = 'DASHBOARD',
  MARKETPLACE = 'MARKETPLACE',
  PROFILE = 'PROFILE',
  MESSAGES = 'MESSAGES',
  WALLET = 'WALLET',
  EDUCATION = 'EDUCATION',
  SETTINGS = 'SETTINGS',
  AI_STUDIO = 'AI_STUDIO' // New view for GenAI features
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  role: 'Freelancer' | 'Client';
  balance: number;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  budget: number;
  deadline: string;
  tags: string[];
  match: number;
  client: string;
}

export enum ImageSize {
  SIZE_1K = '1K',
  SIZE_2K = '2K',
  SIZE_4K = '4K',
}