export type PageId = 'home' | 'products' | 'services' | 'contact' | 'privacy';

export type ProductCategory = 'all' | 'core' | 'ai-analytics' | 'cloud';

export interface ProductItem {
  id: string;
  code: string;
  name: string;
  fullName: string;
  category: Exclude<ProductCategory, 'all'>;
  shortDesc: string;
  overview: string;
  highlights: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  modules: string[];
  accentColor: 'blue' | 'indigo' | 'cyan' | 'sky';
  featured?: boolean;
}

export interface AdditionalSolution {
  id: string;
  name: string;
  summary: string;
  capabilities: string[];
  deployment: string;
}

export interface IndustryService {
  id: string;
  name: string;
  headline: string;
  description: string;
  challenges: string[];
  solutions: string[];
  outcomeMetric: string;
  outcomeContext: string;
}

export interface ServiceCapability {
  index: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface CoreValue {
  title: string;
  subtitle: string;
  description: string;
  iconKey: 'innovation' | 'customer' | 'integrity' | 'collaboration' | 'sustainability';
}

export type ContactTab = 'sales' | 'support' | 'demo';

export type FaqCategory = 'all' | 'products' | 'services' | 'onboarding' | 'security';

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'all'>;
  question: string;
  answer: string;
  keywords: string[];
  actionLabel?: string;
  actionPage?: PageId;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  source?: 'faq' | 'ai' | 'service' | 'error';
  actionCta?: {
    label: string;
    page?: PageId;
    openTicket?: boolean;
  };
  timestamp: string;
}
