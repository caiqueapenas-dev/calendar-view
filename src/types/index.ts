export interface InstagramPage {
  id: string;
  name: string;
  username: string;
}

export interface ScheduledPost {
  id?: string;
  pageId: string;
  pageName: string;
  mediaUrl: string;
  caption: string;
  scheduledAt: Date;
  createdAt: Date;
  status: 'scheduled' | 'published' | 'failed';
  clientId?: string;
}

export interface Client {
  id: string;
  name: string;
  instagramPages: string[];
  accessToken?: string;
  createdAt: Date;
}

export interface User {
  uid: string;
  isAdmin: boolean;
  clientId?: string;
}