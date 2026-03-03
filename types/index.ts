export interface Article {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  category: ArticleCategory;
  subcategory?: string;
  tags: string[];
  author: string;
  date: string;
  lastUpdated: string;
  views: number;
  likes: number;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  readingTime: number;
  language?: string;
}

export type ArticleCategory = 
  | 'programming'
  | 'ai-tools'
  | 'architecture'
  | 'exam';

export type ProgrammingSubcategory = 
  | 'python'
  | 'java'
  | 'algorithms'
  | 'lanqiao-cup';

export type AIToolsSubcategory = 
  | 'claude-code'
  | 'trae'
  | 'prompt-engineering';

export type ArchitectureSubcategory = 
  | 'principles'
  | 'case-studies'
  | 'performance'
  | 'security';

export type ExamSubcategory = 
  | 'xingce'
  | 'shenlun'
  | 'past-papers';

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  subcategories: Subcategory[];
  articleCount: number;
  viewCount: number;
}

export interface Subcategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  articleCount: number;
}

export interface SearchResult {
  articles: Article[];
  total: number;
  page: number;
  pageSize: number;
}

export interface FilterOptions {
  category?: ArticleCategory;
  subcategory?: string;
  tags?: string[];
  difficulty?: string;
  language?: string;
  dateRange?: {
    start: string;
    end: string;
  };
  sortBy?: 'date' | 'views' | 'likes' | 'title';
  sortOrder?: 'asc' | 'desc';
}