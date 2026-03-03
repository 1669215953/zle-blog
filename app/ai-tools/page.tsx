import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Brain, ArrowRight, Clock, Eye, Download, Zap, Lightbulb } from 'lucide-react';
import { getCategoryBySlug, getArticlesByCategory } from '@/data/articles';

export default function AIToolsPage() {
  const category = getCategoryBySlug('ai-tools');
  const articles = getArticlesByCategory('ai-tools');

  const tools = [
    {
      id: 'claude-code',
      name: 'Claude Code',
      icon: '🤖',
      color: 'bg-orange-500',
      description: 'Anthropic推出的AI代码生成工具，强大的代码理解和生成能力',
      features: ['智能代码补全', '代码解释', 'Bug检测', '重构建议'],
      difficulty: '中级',
      articles: 35,
    },
    {
      id: 'trae',
      name: 'Trae',
      icon: '⚡',
      color: 'bg-blue-500',
      description: '现代化的AI辅助编程工具，提升开发效率',
      features: ['快速代码生成', '多语言支持', '智能提示', '项目分析'],
      difficulty: '初级',
      articles: 28,
    },
    {
      id: 'prompt-engineering',
      name: '提示词工程',
      icon: '💡',
      color: 'bg-purple-500',
      description: '掌握提示词设计和优化技巧，获得更好的AI输出',
      features: ['提示词结构', '优化策略', '最佳实践', '案例分析'],
      difficulty: '中级',
      articles: 22,
    },
  ];

  const featuredArticles = [
    {
      title: 'Claude Code完整安装与配置指南',
      excerpt: '手把手教你安装和配置Claude Code，开启AI辅助编程之旅',
      tags: ['Claude Code', 'AI工具', '安装配置'],
      views: 987,
      readingTime: 10,
      difficulty: '初级',
    },
    {
      title: '提示词工程：从入门到精通',
      excerpt: '系统学习提示词工程的核心概念、设计原则和优化策略',
      tags: ['提示词工程', 'AI', 'Prompt'],
      views: 1123,
      readingTime: 22,
      difficulty: '中级',
    },
  ];

  const quickStart = [
    {
      step: 1,
      title: '安装工具',
      description: '根据工具文档完成安装和环境配置',
      icon: Download,
    },
    {
      step: 2,
      title: '基础使用',
      description: '学习工具的基本功能和操作方法',
      icon: Zap,
    },
    {
      step: 3,
      title: '进阶技巧',
      description: '掌握高级功能和优化技巧',
      icon: Lightbulb,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-3 mb-4">
              <Brain className="h-10 w-10" />
              <h1 className="text-4xl md:text-5xl font-bold">AI代码生成工具</h1>
            </div>
            <p className="text-xl text-purple-100 max-w-3xl">
              掌握Claude Code、Trae等AI工具，提升编程效率，开启智能编程新时代
            </p>
            <div className="flex items-center space-x-6 mt-6 text-purple-100">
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
            <h2 className="text-3xl font-bold text-gray-900 mb-8">工具介绍</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {tools.map((tool) => (
                <div
                  key={tool.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className={`${tool.color} w-16 h-16 rounded-xl flex items-center justify-center mb-4`}>
                    <span className="text-3xl">{tool.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{tool.name}</h3>
                  <p className="text-gray-600 mb-4">{tool.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {tool.features.map((feature) => (
                      <span
                        key={feature}
                        className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span className={`px-2 py-1 rounded-full ${
                      tool.difficulty === '初级' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {tool.difficulty}
                    </span>
                    <span>{tool.articles} 篇文章</span>
                  </div>
                  <Link
                    href={`/ai-tools/${tool.id}`}
                    className="inline-flex items-center text-purple-600 hover:text-purple-700 font-medium"
                  >
                    查看详情
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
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
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      article.difficulty === '初级' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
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
                          className="text-xs bg-purple-50 text-purple-600 px-2 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      href="#"
                      className="text-purple-600 hover:text-purple-700 font-medium flex items-center"
                    >
                      阅读全文
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">快速入门</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {quickStart.map((item) => (
                <div key={item.step} className="bg-white rounded-xl shadow-md p-6">
                  <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <item.icon className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-2xl font-bold text-purple-600">{item.step}</span>
                    <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                  </div>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">为什么选择AI编程工具？</h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🚀</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">提升效率</h3>
                <p className="text-gray-600 text-sm">AI工具能够快速生成代码，大幅提升开发效率</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🎯</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">减少错误</h3>
                <p className="text-gray-600 text-sm">智能检测代码错误，提供修复建议</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📚</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">学习辅助</h3>
                <p className="text-gray-600 text-sm">解释代码逻辑，帮助理解复杂概念</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">💡</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">创意启发</h3>
                <p className="text-gray-600 text-sm">提供新的思路和解决方案，激发创造力</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}