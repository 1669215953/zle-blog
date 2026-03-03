import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Code, ArrowRight, Clock, Eye, Tag, BookOpen, Cpu, Trophy } from 'lucide-react';
import { getCategoryBySlug, getArticlesByCategory } from '@/data/articles';

export default function ProgrammingPage() {
  const category = getCategoryBySlug('programming');
  const articles = getArticlesByCategory('programming');

  const subcategories = [
    {
      id: 'python',
      name: 'Python基础',
      icon: BookOpen,
      color: 'bg-yellow-500',
      description: '变量、数据类型、控制流、函数、面向对象编程',
      topics: ['变量与数据类型', '控制流语句', '函数定义与调用', '面向对象编程', '模块与包管理', '异常处理', '文件操作'],
    },
    {
      id: 'java',
      name: 'Java基础',
      icon: Cpu,
      color: 'bg-red-500',
      description: '语法基础、面向对象、集合框架、多线程',
      topics: ['Java语法基础', '面向对象编程', '集合框架', '异常处理', '多线程编程', 'IO流', '反射机制'],
    },
    {
      id: 'algorithms',
      name: '算法讲解',
      icon: Code,
      color: 'bg-green-500',
      description: '排序、搜索、动态规划、图算法',
      topics: ['排序算法', '搜索算法', '动态规划', '贪心算法', '图算法', '字符串算法', '数学算法'],
    },
    {
      id: 'lanqiao-cup',
      name: '蓝桥杯',
      icon: Trophy,
      color: 'bg-purple-500',
      description: '历年真题、解题技巧、复杂度分析',
      topics: ['历年真题解析', '解题技巧总结', '算法复杂度分析', '常见题型归纳', '竞赛策略'],
    },
  ];

  const featuredArticles = [
    {
      title: 'Python面向对象编程深度解析',
      excerpt: '深入理解Python的类与对象、继承、多态等核心概念',
      tags: ['Python', '面向对象'],
      views: 1234,
      readingTime: 15,
      difficulty: '中级',
    },
    {
      title: 'Java集合框架详解',
      excerpt: '全面解析Java集合框架的核心接口和实现类',
      tags: ['Java', '集合'],
      views: 876,
      readingTime: 18,
      difficulty: '中级',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-3 mb-4">
              <Code className="h-10 w-10" />
              <h1 className="text-4xl md:text-5xl font-bold">传统语言编程知识</h1>
            </div>
            <p className="text-xl text-blue-100 max-w-3xl">
              系统学习Python和Java编程语言，掌握经典算法，攻克蓝桥杯竞赛
            </p>
            <div className="flex items-center space-x-6 mt-6 text-blue-100">
              <span className="flex items-center">
                <BookOpen className="h-5 w-5 mr-2" />
                {category?.articleCount || 0} 篇文章
              </span>
              <span className="flex items-center">
                <Eye className="h-5 w-5 mr-2" />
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
                      <div className="flex flex-wrap gap-2">
                        {sub.topics.slice(0, 4).map((topic) => (
                          <span
                            key={topic}
                            className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full"
                          >
                            {topic}
                          </span>
                        ))}
                        {sub.topics.length > 4 && (
                          <span className="text-xs text-gray-500">+{sub.topics.length - 4} 更多</span>
                        )}
                      </div>
                      <Link
                        href={`/programming/${sub.id}`}
                        className="inline-flex items-center mt-4 text-blue-600 hover:text-blue-700 font-medium"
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredArticles.map((article, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-center space-x-2 mb-3">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      article.difficulty === '初级' ? 'bg-green-100 text-green-700' :
                      article.difficulty === '中级' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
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
                          className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full flex items-center"
                        >
                          <Tag className="h-3 w-3 mr-1" />
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      href="#"
                      className="text-blue-600 hover:text-blue-700 font-medium flex items-center"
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

        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">学习路径</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-blue-600">1</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">基础语法</h3>
                <p className="text-gray-600 mb-4">掌握Python和Java的基础语法，包括变量、数据类型、控制流等核心概念</p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    Python基础语法
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    Java基础语法
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    面向对象编程
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-green-600">2</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">算法进阶</h3>
                <p className="text-gray-600 mb-4">学习经典算法和数据结构，提升编程思维和问题解决能力</p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    排序与搜索算法
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    动态规划
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    图算法
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-purple-600">3</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">竞赛实战</h3>
                <p className="text-gray-600 mb-4">通过蓝桥杯等竞赛题目检验学习成果，提升实战能力</p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                    历年真题练习
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                    解题技巧总结
                  </li>
                  <li className="flex items-center">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                    复杂度分析
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}