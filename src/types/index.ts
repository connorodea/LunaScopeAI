// Core Types
export interface User {
  id: string;
  name: string;
  email: string;
  birthDate: Date;
  birthTime: string;
  birthLocation: {
    city: string;
    country: string;
    latitude: number;
    longitude: number;
    timezone: string;
  };
  subscriptionStatus: 'free' | 'premium' | 'trial';
  subscriptionExpiry?: Date;
  createdAt: Date;
  preferences: UserPreferences;
}

export interface UserPreferences {
  notifications: boolean;
  theme: 'light' | 'dark' | 'auto';
  language: string;
  adviceCategories: AdviceCategory[];
}

// Astrology Types
export interface AstrologyData {
  sun: Planet;
  moon: Planet;
  ascendant: Planet;
  planets: Planet[];
  houses: House[];
  aspects: Aspect[];
}

export interface Planet {
  name: string;
  sign: string;
  house: number;
  degree: number;
  retrograde: boolean;
}

export interface House {
  number: number;
  sign: string;
  degree: number;
}

export interface Aspect {
  planet1: string;
  planet2: string;
  type: string;
  orb: number;
  applying: boolean;
}

export interface AstrologyPreferences {
  defaultTheme: string;
  defaultLanguage: string;
  autoGenerateTransits: boolean;
  favoriteChartTypes: string[];
  enableNotifications: boolean;
  cacheSettings: {
    enabled: boolean;
    maxAge: number; // hours
  };
}

export interface ChartHistoryEntry {
  id: string;
  chartType: 'natal' | 'synastry' | 'transit' | 'composite' | 'planetary-return';
  title: string;
  description?: string;
  generatedAt: Date;
  parameters: any; // The request parameters used to generate the chart
  thumbnail?: string; // Base64 encoded thumbnail if available
  isFavorite: boolean;
}

// Advice Types
export type AdviceCategory = 
  | 'relationships'
  | 'career'
  | 'personal-growth'
  | 'health'
  | 'finance'
  | 'spirituality'
  | 'family'
  | 'dreams';

export interface AdviceRequest {
  id: string;
  userId: string;
  category: AdviceCategory;
  question: string;
  context?: string;
  createdAt: Date;
  priority: 'low' | 'medium' | 'high';
}

export interface AdviceResponse {
  id: string;
  requestId: string;
  content: string;
  astrologyInsights?: string;
  actionSteps: string[];
  relatedTopics: string[];
  confidence: number;
  createdAt: Date;
}

// Compatibility Types
export interface CompatibilityAnalysis {
  id: string;
  user1Id: string;
  user2Id: string;
  overallScore: number;
  categories: {
    romantic: number;
    friendship: number;
    business: number;
    communication: number;
  };
  strengths: string[];
  challenges: string[];
  advice: string;
  detailedAnalysis: string;
  createdAt: Date;
}

// Dream Types
export interface Dream {
  id: string;
  userId: string;
  title: string;
  description: string;
  date: Date;
  emotions: string[];
  symbols: string[];
  interpretation?: DreamInterpretation;
}

export interface DreamInterpretation {
  id: string;
  dreamId: string;
  mainThemes: string[];
  symbolMeanings: { symbol: string; meaning: string }[];
  emotionalSignificance: string;
  lifeConnections: string;
  actionItems: string[];
  confidence: number;
  createdAt: Date;
}

// Subscription Types
export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  interval: 'monthly' | 'yearly';
  features: string[];
  popular?: boolean;
}

// UI Types
export interface NavigationItem {
  id: string;
  label: string;
  path: string;
  icon: string;
  requiresAuth?: boolean;
  requiresPremium?: boolean;
}

// API Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// Form Types
export interface OnboardingFormData {
  name: string;
  email: string;
  birthDate: string;
  birthTime: string;
  birthCity: string;
  birthCountry: string;
  interests: AdviceCategory[];
  agreeToTerms: boolean;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}