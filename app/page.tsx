import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Code, Brain, Building2, BookOpen, ArrowRight, TrendingUp, Users, Star } from 'lucide-react';

export default function Home() {
  const categories = [
    {
      title: '传统语言编程',
      description: 'Python和Java基础语法、经典算法、蓝桥杯竞赛题型详解',
      icon: Code,
      color: 'bg-blue-500',
      href: '/programming',
      stats: { articles: 120, views: '50K+' },
    },
    {
      title: 'AI代码生成工具',
      description: 'Claude Code、Trae等AI工具安装配置、使用技巧、提示词工程',
      icon: Brain,
      color: 'bg-purple-500',
      href: '/ai-tools',
      stats: { articles: 85, views: '35K+' },
    },
    {
      title: '架构工程师设计',
      description: '软件架构原则、系统设计案例、性能优化与安全考量',
      icon: Building2,
      color: 'bg-green-500',
      href: '/architecture',
      stats: { articles: 65, views: '28K+' },
    },
    {
      title: '考公考编学习',
      description: '行测解题技巧、申论写作指导、历年真题解析与备考策略',
      icon: BookOpen,
      color: 'bg-orange-500',
      href: '/exam',
      stats: { articles: 150, views: '80K+' },
    },
  ];

  const recentArticles = [
    {
      title: 'Python面向对象编程深度解析',
      category: '编程知识',
      date: '2026-03-01',
      views: 1234,
      excerpt: '深入理解Python的类与对象、继承、多态等核心概念...',
    },
    {
      title: 'Claude Code完整安装与配置指南',
      category: 'AI工具',
      date: '2026-02-28',
      views: 987,
      excerpt: '手把手教你安装和配置Claude Code，开启AI辅助编程之旅...',
    },
    {
      title: '微服务架构设计最佳实践',
      category: '架构设计',
      date: '2026-02-25',
      views: 756,
      excerpt: '探讨微服务架构的设计原则、服务拆分策略和常见问题...',
    },
    {
      title: '行测数量关系解题技巧大全',
      category: '考公考编',
      date: '2026-02-20',
      views: 2341,
      excerpt: '系统梳理行测数量关系的各类题型和解题方法...',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                欢迎来到zle的个人技术空间
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-primary-100">
                探索编程、AI工具、架构设计与考公考编的知识海洋
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/programming"
                  className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
                >
                  开始学习
                </Link>
                <Link
                  href="/about"
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors"
                >
                  了解更多
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">知识分类</h2>
              <p className="text-gray-600">系统化的知识体系，助你快速成长</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((category) => (
                <Link
                  key={category.title}
                  href={category.href}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 group"
                >
                  <div className={`${category.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                    <category.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{category.title}</h3>
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{category.stats.articles} 篇文章</span>
                    <span>{category.stats.views} 阅读</span>
                  </div>
                  <div className="mt-4 flex items-center text-primary-600 font-medium group-hover:translate-x-2 transition-transform">
                    <span>了解更多</span>
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">最新文章</h2>
              <p className="text-gray-600">持续更新，分享最新技术见解</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recentArticles.map((article) => (
                <div
                  key={article.title}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                      {article.category}
                    </span>
                    <span className="text-sm text-gray-500">{article.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{article.title}</h3>
                  <p className="text-gray-600 mb-4">{article.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {article.views}
                      </span>
                    </div>
                    <Link
                      href="#"
                      className="text-primary-600 hover:text-primary-700 font-medium flex items-center"
                    >
                      阅读全文
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4">数据统计</h2>
              <p className="text-primary-100 mb-12">持续成长的知识库</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-white/20 rounded-xl p-8 backdrop-blur-sm">
                  <TrendingUp className="h-12 w-12 mx-auto mb-4" />
                  <div className="text-4xl font-bold mb-2">420+</div>
                  <div className="text-primary-100">优质文章</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-white/20 rounded-xl p-8 backdrop-blur-sm">
                  <Users className="h-12 w-12 mx-auto mb-4" />
                  <div className="text-4xl font-bold mb-2">193K+</div>
                  <div className="text-primary-100">总阅读量</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-white/20 rounded-xl p-8 backdrop-blur-sm">
                  <Star className="h-12 w-12 mx-auto mb-4" />
                  <div className="text-4xl font-bold mb-2">4</div>
                  <div className="text-primary-100">知识分类</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}