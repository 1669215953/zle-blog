import { Article, Category } from '@/types';

export const categories: Category[] = [
  {
    id: 'programming',
    name: '传统语言编程',
    slug: 'programming',
    description: 'Python和Java基础语法、经典算法、蓝桥杯竞赛题型详解',
    icon: 'Code',
    color: 'bg-blue-500',
    subcategories: [
      { id: 'python', name: 'Python基础', slug: 'python', description: 'Python语言基础语法和核心概念', articleCount: 45 },
      { id: 'java', name: 'Java基础', slug: 'java', description: 'Java语言基础语法和面向对象编程', articleCount: 42 },
      { id: 'algorithms', name: '算法讲解', slug: 'algorithms', description: '排序、搜索、动态规划等经典算法', articleCount: 25 },
      { id: 'lanqiao-cup', name: '蓝桥杯', slug: 'lanqiao-cup', description: '蓝桥杯竞赛题型和解法分析', articleCount: 8 },
    ],
    articleCount: 120,
    viewCount: 50000,
  },
  {
    id: 'ai-tools',
    name: 'AI代码生成工具',
    slug: 'ai-tools',
    description: 'Claude Code、Trae等AI工具安装配置、使用技巧、提示词工程',
    icon: 'Brain',
    color: 'bg-purple-500',
    subcategories: [
      { id: 'claude-code', name: 'Claude Code', slug: 'claude-code', description: 'Claude Code安装配置和使用教程', articleCount: 35 },
      { id: 'trae', name: 'Trae', slug: 'trae', description: 'Trae工具安装配置和使用教程', articleCount: 28 },
      { id: 'prompt-engineering', name: '提示词工程', slug: 'prompt-engineering', description: '提示词设计和优化策略', articleCount: 22 },
    ],
    articleCount: 85,
    viewCount: 35000,
  },
  {
    id: 'architecture',
    name: '架构工程师设计',
    slug: 'architecture',
    description: '软件架构原则、系统设计案例、性能优化与安全考量',
    icon: 'Building2',
    color: 'bg-green-500',
    subcategories: [
      { id: 'principles', name: '架构原则', slug: 'principles', description: '软件架构设计原则和方法论', articleCount: 25 },
      { id: 'case-studies', name: '案例分析', slug: 'case-studies', description: '系统设计案例和架构决策', articleCount: 22 },
      { id: 'performance', name: '性能优化', slug: 'performance', description: '架构性能优化技巧', articleCount: 10 },
      { id: 'security', name: '安全考量', slug: 'security', description: '架构安全设计和最佳实践', articleCount: 8 },
    ],
    articleCount: 65,
    viewCount: 28000,
  },
  {
    id: 'exam',
    name: '考公考编学习',
    slug: 'exam',
    description: '行测解题技巧、申论写作指导、历年真题解析与备考策略',
    icon: 'BookOpen',
    color: 'bg-orange-500',
    subcategories: [
      { id: 'xingce', name: '行测', slug: 'xingce', description: '言语理解、数量关系、判断推理、资料分析', articleCount: 75 },
      { id: 'shenlun', name: '申论', slug: 'shenlun', description: '申论写作指导和热点分析', articleCount: 45 },
      { id: 'past-papers', name: '真题解析', slug: 'past-papers', description: '历年真题和高频考点解析', articleCount: 30 },
    ],
    articleCount: 150,
    viewCount: 80000,
  },
];

export const articles: Article[] = [
  {
    id: '1',
    title: 'Python面向对象编程深度解析',
    slug: 'python-oop-deep-dive',
    content: 'Python是一门支持多种编程范式的语言，其中面向对象编程（OOP）是其核心特性之一...',
    excerpt: '深入理解Python的类与对象、继承、多态等核心概念，掌握面向对象编程的精髓',
    category: 'programming',
    subcategory: 'python',
    tags: ['Python', '面向对象', '类', '继承', '多态'],
    author: 'zle',
    date: '2026-03-01',
    lastUpdated: '2026-03-01',
    views: 1234,
    likes: 89,
    difficulty: 'intermediate',
    readingTime: 15,
    language: 'python',
  },
  {
    id: '2',
    title: 'Claude Code完整安装与配置指南',
    slug: 'claude-code-installation-guide',
    content: 'Claude Code是Anthropic推出的AI代码生成工具，能够帮助开发者提高编程效率...',
    excerpt: '手把手教你安装和配置Claude Code，开启AI辅助编程之旅',
    category: 'ai-tools',
    subcategory: 'claude-code',
    tags: ['Claude Code', 'AI工具', '安装配置', '开发效率'],
    author: 'zle',
    date: '2026-02-28',
    lastUpdated: '2026-02-28',
    views: 987,
    likes: 67,
    difficulty: 'beginner',
    readingTime: 10,
  },
  {
    id: '3',
    title: '微服务架构设计最佳实践',
    slug: 'microservices-best-practices',
    content: '微服务架构是一种将单一应用程序开发为一组小型服务的方法，每个服务运行在自己的进程中...',
    excerpt: '探讨微服务架构的设计原则、服务拆分策略和常见问题解决方案',
    category: 'architecture',
    subcategory: 'case-studies',
    tags: ['微服务', '架构设计', '系统设计', '最佳实践'],
    author: 'zle',
    date: '2026-02-25',
    lastUpdated: '2026-02-25',
    views: 756,
    likes: 54,
    difficulty: 'advanced',
    readingTime: 20,
  },
  {
    id: '4',
    title: '行测数量关系解题技巧大全',
    slug: 'xingce-quantity-relationship-tips',
    content: '数量关系是行测考试中的重要题型，主要考查考生的数学运算能力和逻辑思维能力...',
    excerpt: '系统梳理行测数量关系的各类题型和解题方法，助你快速提分',
    category: 'exam',
    subcategory: 'xingce',
    tags: ['行测', '数量关系', '解题技巧', '备考策略'],
    author: 'zle',
    date: '2026-02-20',
    lastUpdated: '2026-02-20',
    views: 2341,
    likes: 156,
    difficulty: 'intermediate',
    readingTime: 25,
  },
  {
    id: '5',
    title: 'Java集合框架详解',
    slug: 'java-collections-framework',
    content: 'Java集合框架是Java编程中最重要的部分之一，它提供了一套性能优良、使用方便的接口和类...',
    excerpt: '全面解析Java集合框架的核心接口和实现类，掌握集合的使用技巧',
    category: 'programming',
    subcategory: 'java',
    tags: ['Java', '集合框架', 'List', 'Set', 'Map'],
    author: 'zle',
    date: '2026-02-18',
    lastUpdated: '2026-02-18',
    views: 876,
    likes: 62,
    difficulty: 'intermediate',
    readingTime: 18,
    language: 'java',
  },
  {
    id: '6',
    title: '提示词工程：从入门到精通',
    slug: 'prompt-engineering-guide',
    content: '提示词工程是设计和优化提示词以获得更好AI输出的艺术和科学...',
    excerpt: '系统学习提示词工程的核心概念、设计原则和优化策略',
    category: 'ai-tools',
    subcategory: 'prompt-engineering',
    tags: ['提示词工程', 'AI', 'Prompt', '优化策略'],
    author: 'zle',
    date: '2026-02-15',
    lastUpdated: '2026-02-15',
    views: 1123,
    likes: 78,
    difficulty: 'intermediate',
    readingTime: 22,
  },
  {
    id: '7',
    title: '高并发系统架构设计',
    slug: 'high-concurrency-architecture',
    content: '高并发系统架构设计是现代互联网应用的核心挑战之一，需要综合考虑多个方面...',
    excerpt: '深入探讨高并发系统的架构设计原则、技术选型和优化策略',
    category: 'architecture',
    subcategory: 'performance',
    tags: ['高并发', '系统架构', '性能优化', '分布式'],
    author: 'zle',
    date: '2026-02-12',
    lastUpdated: '2026-02-12',
    views: 654,
    likes: 45,
    difficulty: 'advanced',
    readingTime: 30,
  },
  {
    id: '8',
    title: '申论写作：如何写出高分文章',
    slug: 'shenlun-writing-guide',
    content: '申论是公务员考试中的重要科目，主要考查考生的阅读理解能力、综合分析能力和文字表达能力...',
    excerpt: '掌握申论写作的核心技巧和评分标准，写出高分申论文章',
    category: 'exam',
    subcategory: 'shenlun',
    tags: ['申论', '写作技巧', '高分策略', '范文分析'],
    author: 'zle',
    date: '2026-02-10',
    lastUpdated: '2026-02-10',
    views: 1876,
    likes: 123,
    difficulty: 'intermediate',
    readingTime: 28,
  },
];

export function getArticlesByCategory(category: string): Article[] {
  return articles.filter(article => article.category === category);
}

export function getArticlesBySubcategory(category: string, subcategory: string): Article[] {
  return articles.filter(
    article => article.category === category && article.subcategory === subcategory
  );
}

export function getArticleById(id: string): Article | undefined {
  return articles.find(article => article.id === id);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find(article => article.slug === slug);
}

export function searchArticles(query: string): Article[] {
  const lowerQuery = query.toLowerCase();
  return articles.filter(article =>
    article.title.toLowerCase().includes(lowerQuery) ||
    article.excerpt.toLowerCase().includes(lowerQuery) ||
    article.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(category => category.slug === slug);
}