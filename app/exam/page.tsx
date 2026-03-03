import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { BookOpen, ArrowRight, Clock, Eye, FileText, Target, TrendingUp } from 'lucide-react';
import { getCategoryBySlug, getArticlesByCategory } from '@/data/articles';

export default function ExamPage() {
  const category = getCategoryBySlug('exam');
  const articles = getArticlesByCategory('exam');

  const subcategories = [
    {
      id: 'xingce',
      name: '行测',
      icon: Target,
      color: 'bg-orange-500',
      description: '言语理解、数量关系、判断推理、资料分析等题型',
      topics: ['言语理解', '数量关系', '判断推理', '资料分析', '常识判断'],
    },
    {
      id: 'shenlun',
      name: '申论',
      icon: FileText,
      color: 'bg-blue-500',
      description: '申论写作指导、热点分析和范文示例',
      topics: ['写作技巧', '热点分析', '范文示例', '评分标准', '备考策略'],
    },
    {
      id: 'past-papers',
      name: '真题解析',
      icon: BookOpen,
      color: 'bg-green-500',
      description: '历年真题和高频考点解析',
      topics: ['历年真题', '高频考点', '错题分析', '模拟测试', '冲刺预测'],
    },
  ];

  const featuredArticles = [
    {
      title: '行测数量关系解题技巧大全',
      excerpt: '系统梳理行测数量关系的各类题型和解题方法，助你快速提分',
      tags: ['行测', '数量关系', '解题技巧'],
      views: 2341,
      readingTime: 25,
      difficulty: '中级',
    },
    {
      title: '申论写作：如何写出高分文章',
      excerpt: '掌握申论写作的核心技巧和评分标准，写出高分申论文章',
      tags: ['申论', '写作技巧', '高分策略'],
      views: 1876,
      readingTime: 28,
      difficulty: '中级',
    },
  ];

  const examStats = [
    { label: '行测题目', value: '500+', icon: Target },
    { label: '申论范文', value: '100+', icon: FileText },
    { label: '历年真题', value: '50套', icon: BookOpen },
    { label: '高频考点', value: '300+', icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-3 mb-4">
              <BookOpen className="h-10 w-10" />
              <h1 className="text-4xl md:text-5xl font-bold">考公考编学习</h1>
            </div>
            <p className="text-xl text-orange-100 max-w-3xl">
              系统备考行测申论，掌握解题技巧，成功上岸
            </p>
            <div className="flex items-center space-x-6 mt-6 text-orange-100">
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
            <h2 className="text-3xl font-bold text-gray-900 mb-8">学习模块</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {subcategories.map((sub) => (
                <div
                  key={sub.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className={`${sub.color} p-3 rounded-lg w-fit mb-4`}>
                    <sub.icon className="h-6 w-6 text-white" />
                  </div>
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
                    href={`/exam/${sub.id}`}
                    className="inline-flex items-center text-orange-600 hover:text-orange-700 font-medium"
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
                    <span className="text-xs font-medium px-2 py-1 rounded-full bg-yellow-100 text-yellow-700">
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
                          className="text-xs bg-orange-50 text-orange-600 px-2 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      href="#"
                      className="text-orange-600 hover:text-orange-700 font-medium flex items-center"
                    >
                      阅读全文
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">学习资源统计</h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {examStats.map((stat) => (
                <div key={stat.label} className="bg-white rounded-xl shadow-md p-6 text-center">
                  <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="h-8 w-8 text-orange-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 text-white">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="mb-6 md:mb-0">
                  <h2 className="text-3xl font-bold mb-4">开始备考之旅</h2>
                  <p className="text-orange-100 max-w-xl">
                    系统学习行测申论，掌握解题技巧，成功上岸。
                  </p>
                </div>
                <div className="flex space-x-4">
                  <Link
                    href="/exam/xingce"
                    className="bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors flex items-center"
                  >
                    <Target className="h-5 w-5 mr-2" />
                    行测学习
                  </Link>
                  <Link
                    href="/exam/shenlun"
                    className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-orange-600 transition-colors flex items-center"
                  >
                    <FileText className="h-5 w-5 mr-2" />
                    申论学习
                  </Link>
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