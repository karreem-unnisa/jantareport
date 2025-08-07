export interface Issue {
  id: string;
  userId?: string;
  region: string;
  issueText: string;
  audioUrl?: string;
  audioBlob?: Blob;
  timestamp: Date;
  status: 'pending' | 'in-progress' | 'resolved';
  category: 'roads' | 'water' | 'electricity' | 'sanitation' | 'education' | 'healthcare' | 'other';
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  sentiment?: {
    label: string;
    score: number;
  };
  keywords?: string[];
  summary?: string;
  autoDetectedLanguage?: string;
  confidence?: number;
}

export type Language = 'english' | 'hindi' | 'telugu' | 'tamil' | 'bengali' | 'marathi';

export interface VoiceRecording {
  blob: Blob;
  url: string;
  duration: number;
}

export interface Translation {
  [key: string]: {
    [key in Language]: string;
  };
}