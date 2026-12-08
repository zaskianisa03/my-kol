export type PlatformType = 'Instagram' | 'TikTok' | 'YouTube';

export type CategoryType =
  | 'Beauty & Lifestyle'
  | 'Tech & Gadgets'
  | 'Food & Culinary'
  | 'Health & Fitness'
  | 'Travel & Leisure'
  | 'Finance & Career'
  | 'Gaming & Esports';

export type AppView =
  | 'landing'
  | 'login'
  | 'register'
  | 'dashboard'
  | 'discovery'
  | 'performance'
  | 'sentiment'
  | 'fake-audience'
  | 'comparison'
  | 'reports'
  | 'settings';

export interface PerformancePoint {
  date: string;
  engagementRate: number;
  reach: number;
  likes: number;
  views: number;
}

export interface SentimentSample {
  id: string;
  author: string;
  text: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  likes: number;
}

export interface KolProfile {
  id: string;
  username: string;
  name: string;
  platform: PlatformType;
  category: CategoryType;
  location: string;
  audienceDemographic: string;
  avatarInitials: string;
  avatarColors: [string, string];
  verified: boolean;
  followers: number;
  followersLabel: string;
  totalLikes: number;
  totalLikesLabel: string;
  totalComments: number;
  totalCommentsLabel: string;
  totalViews: number;
  totalViewsLabel: string;
  engagementRate: number;
  avgLikes: number;
  avgComments: number;
  authenticPercentage: number;
  suspiciousPercentage: number;
  authenticityScore: number;
  campaignFit: {
    awareness: number;
    conversion: number;
    community: number;
  };
  bio: string;
  performanceTrend: PerformancePoint[];
  sentiment: {
    totalAnalyzed: number;
    totalAnalyzedLabel: string;
    positivePct: number;
    negativePct: number;
    neutralPct: number;
    samples: SentimentSample[];
  };
  authenticitySignals: {
    growthConsistency: string;
    commentQuality: string;
    botPatternRisk: 'Low' | 'Moderate' | 'Elevated';
  };
}

export interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  role: string;
  organization: string;
  password?: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  target: string;
  kolId: string;
  timestamp: string;
  type: 'analysis' | 'report' | 'sentiment' | 'authenticity';
}

export interface NotificationPrefs {
  weeklyDigest: boolean;
  authenticityAlerts: boolean;
  shortlistUpdates: boolean;
}
