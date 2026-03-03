import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Building2, ArrowRight, Clock, Eye, Layers, Shield, Zap, Database } from 'lucide-react';
import { getCategoryBySlug, getArticlesByCategory } from '@/data/articles';

export default function ArchitecturePage() {
  const category = getCategoryBySlug('architecture');
  const articles = getArticlesByCategory('architecture');

  const subcategories = [
    {
      id: 'principles',
      name: '架构原则',
      icon: Layers,
      color: 'bg-green-500',
      description: '软件架构设计原则、设计模式和方法论',
      topics: ['SOLID原则', '设计模式', '架构模式', '领域驱动设计', '整洁架构'],
    },
    {
      id: 'case-studies',
      name: '案例分析',
      icon: Database,
      color: 'bg-blue-500',
      description: '系统设计案例分析和架构决策过程',
      topics: ['微服务架构', '分布式系统', '高并发设计', '系统拆分', '技术选型'],
    },
    {
      id: 'performance',
      name: '性能优化',
      icon: Zap,
      color: 'bg-yellow-500',
      description: '架构性能优化和可扩展性设计',
      topics: ['缓存策略', '数据库优化', '负载均衡', '异步处理', '性能监控'],
    },
    {
      id: 'security',
      name: '安全考量',
      icon: Shield,
      color: 'bg-red-500',
      description: '架构安全设计和最佳实践',
      topics: ['身份认证', '数据加密', '访问控制', '安全审计', '漏洞防护'],
    },
  ];

  const featuredArticles = [
    {
      title: '微服务架构设计最佳实践',
      excerpt: '探讨微服务架构的设计原则、服务拆分策略和常见问题解决方案',
      tags: ['微服务', '架构设计', '系统设计'],
      views: 756,
      readingTime: 20,
      difficulty: '高级',
    },
    {
      title: '高并发系统架构设计',
      excerpt: '深入探讨高并发系统的架构设计原则、技术选型和优化策略',
      tags: ['高并发', '系统架构', '性能优化'],
      views: 654,
      readingTime: 30,
      difficulty: '高级',
    },
  ];

  const architectureLevels = [
    {
      level: 1,
      title: '基础架构',
      description: '掌握基本的架构设计原则和模式',
      skills: ['SOLID原则', '设计模式', '分层架构', 'MVC模式'],
    },
    {
      level: 2,
      title: '中级架构',
      description: '能够设计中小型系统的整体架构',
      skills: ['微服务架构', '分布式系统', '数据库设计', '缓存策略'],
    },
    {
      level: 3,
      title: '高级架构',
      description: '能够设计大型复杂系统的架构',
      skills: ['高并发设计', '系统优化', '安全架构', '技术选型'],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-r from-green-600 to-teal-600 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-3 mb-4">
              <Building2 className="h-10 w-10" />
              <h1 className="text-4xl md:text-5xl font-bold">架构工程师设计</h1>
            </div>
            <p className="text-xl text-green-100 max-w-3xl">
              深入学习软件架构设计原则、系统设计案例、性能优化与安全考量
            </p>
            <div className="flex items-center space-x-6 mt-6 text-green-100">
              <span className="flex items-center">
                <Eye className="h-5 w-5 mr-2" />
                {category?.articleCount || 0} 篇文章
              </span>
              <span className="flex items-center">
                <Clock className="h-5 w-5 mr-2" />
                {category?.viewCount || 0} 阅读
              </span>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">知识模块</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {subcategories.map((sub) => (
                <div
                  key={sub.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-start space-x-4">
                    <div className={`${sub.color} p-3 rounded-lg`}>
                      <sub.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{sub.name}</h3>
                      <p className="text-gray-600 mb-4">{sub.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {sub.topics.map((topic) => (
                          <span
                            key={topic}
                            className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={`/architecture/${sub.id}`}
                        className="inline-flex items-center text-green-600 hover:text-green-700 font-medium"
                      >
                        查看详情
                        <ArrowRight className="h-4 w-4 ml-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">精选文章</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {featuredArticles.map((article, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="text-xs font-medium px-2 py-1 rounded-full bg-red-100 text-red-700">
                      {article.difficulty}
                    </span>
                    <span className="text-sm text-gray-500 flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {article.readingTime} 分钟
                    </span>
                    <span className="text-sm text-gray-500 flex items-center">
                      <Eye className="h-4 w-4 mr-1" />
                      {article.views}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{article.title}</h3>
                  <p className="text-gray-600 mb-4">{article.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {article.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs bg-green-50 text-green-600 px-2 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      href="#"
                      className="text-green-600 hover:text-green-700 font-medium flex items-center"
                    >
                      阅读全文
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">架构师成长路径</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {architectureLevels.map((level) => (
                <div key={level.level} className="bg-white rounded-xl shadow-md p-6">
                  <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <span className="text-2xl font-bold text-green-600">{level.level}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{level.title}</h3>
                  <p className="text-gray-600 mb-4">{level.description}</p>
                  <ul className="space-y-2">
                    {level.skills.map((skill, index) => (
                      <li key={index} className="flex items-start text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">为什么学习架构设计？</h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🏗️</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">系统思维</h3>
                <p className="text-gray-600 text-sm">培养全局视角，理解系统整体架构</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">⚡</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">性能优化</h3>
                <p className="text-gray-600 text-sm">掌握性能优化技巧，提升系统效率</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🛡️</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">安全设计</h3>
                <p className="text-gray-600 text-sm">构建安全可靠的系统架构</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📈</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">可扩展性</h3>
                <p className="text-gray-600 text-sm">设计可扩展的系统，支持业务增长</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}