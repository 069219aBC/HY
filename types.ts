export interface Project {
  id: string;
  title: string;
  status: 'Design' | 'Construction' | 'Completed';
  progress: number;
  startDate: string; // 2025 date
  image: string;
  type: 'Residential' | 'Office' | 'Commercial';
}

export interface ServiceItem {
  icon: string;
  title: string;
  desc: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum AppMode {
  WEBSITE = 'WEBSITE', // Desktop view
  APP = 'APP' // Mobile view
}