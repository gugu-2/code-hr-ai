// Existing types...

export interface JobPosting {
  id: string;
  title: string;
  department: string;
  description: string;
  requirements: string[];
  qualifications: string[];
  benefits: string[];
  culturalValues: string[];
  location: string;
  type: 'full-time' | 'part-time' | 'contract';
  salary: {
    min: number;
    max: number;
    currency: string;
  };
  status: 'draft' | 'published' | 'closed';
  createdAt: string;
  updatedAt: string;
}

export interface VoiceCall {
  id: string;
  employeeId: string;
  type: 'interview' | 'feedback' | 'general';
  status: 'scheduled' | 'in-progress' | 'completed';
  scheduledAt: string;
  duration?: number;
  recording?: string;
  transcript?: string;
  analysis?: {
    sentiment: 'positive' | 'neutral' | 'negative';
    keyPoints: string[];
    actionItems: string[];
    followUp: string[];
  };
}

export interface SocialPost {
  id: string;
  platform: 'linkedin' | 'twitter' | 'facebook';
  content: string;
  media?: string[];
  status: 'draft' | 'scheduled' | 'published';
  scheduledAt?: string;
  publishedAt?: string;
  performance?: {
    views: number;
    likes: number;
    shares: number;
    comments: number;
    clicks: number;
  };
}

export interface AIAnalysis {
  id: string;
  type: 'performance' | 'retention' | 'recruitment' | 'engagement';
  subject: {
    type: 'employee' | 'team' | 'department';
    id: string;
  };
  metrics: Record<string, number>;
  predictions: {
    likelihood: number;
    confidence: number;
    factors: string[];
    recommendations: string[];
  };
  createdAt: string;
}