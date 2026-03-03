import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { BookOpen, ArrowRight, Clock, CheckCircle, Target, TrendingUp, AlertCircle } from 'lucide-react';

export default function PastPapersPage() {
  const recentYears = [
    { year: 2025, papers: ['国考', '省考', '事业单位'], status: '最新' },
    { year: 2024, papers: ['国考', '省考', '事业单位'], status: '热门' },
    { year: 2023, papers: ['国考', '省考', '事业单位'], status: '经典' },
    { year: 2022, papers: ['国考', '省考', '事业单位'], status: '经典' },
  ];

  const highFrequencyPoints = [
    {
      category: '行测',
      points: [
        { name: '言语理解', frequency: '高频', count: 85 },
        { name: '数量关系', frequency: '中频', count: 62 },
        { name: '判断推理', frequency: '高频', count: 78 },
        { name: '资料分析', frequency: '高频', count: 71 },
        { name: '常识判断', frequency: '中频', count: 56 },
      ],
    },
    {
      category: '申论',
      points: [
        { name: '归纳概括', frequency: '高频', count: 92 },
        { name: '综合分析', frequency: '高频', count: 88 },
        { name: '贯彻执行', frequency: '中频', count: 65 },
        { name: '文章写作', frequency: '高频', count: 95 },
        { name: '提出对策', frequency: '中频', count: 58 },
      ],
    },
  ];

  const mockTests = [
    {
      id: 1,
      title: '2025年国考行测模拟卷',
      type: '行测',
      questions: 130,
      duration: '120分钟',
      difficulty: '中等',
      status: '可练习',
    },
    {
      id: 2,
      title: '2025年国考申论模拟卷',
      type: '申论',
      questions: 4,
      duration: '150分钟',
      difficulty: '中等',
      status: '可练习',
    },
    {
      id: 3,
      title: '2024年省考行测模拟卷',
      type: '行测',
      questions: 120,
      duration: '120分钟',
      difficulty: '中等',
      status: '可练习',
    },
  ];

  const analysisTips = [
    {
      title: '错题整理',
      description: '系统整理错题，分析错误原因',
      tips: [
        '建立错题本',
        '分类整理错题',
        '标注错误原因',
        '定期回顾复习',
      ],
    },
    {
      title: '考点归纳',
      description: '归纳高频考点，重点突破',
      tips: [
        '统计考点频率',
        '识别重点难点',
        '制定复习计划',
        '针对性练习',
      ],
    },
    {
      title: '时间管理',
      description: '合理分配答题时间，提高效率',
      tips: [
        '模拟真实考试',
        '记录答题时间',
        '优化答题顺序',
        '提高答题速度',
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-r from-green-500 to-teal-500 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-3 mb-4">
              <BookOpen className="h-10 w-10" />
              <h1 className="text-4xl md:text-5xl font-bold">真题解析</h1>
            </div>
            <p className="text-xl text-green-100 max-w-3xl">
              历年真题和高频考点解析，助你全面备考
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">历年真题</h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
              {recentYears.map((year) => (
                <div
                  key={year.year}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">{year.year}年</h3>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      year.status === '最新' ? 'bg-green-100 text-green-700' :
                      year.status === '热门' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {year.status}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {year.papers.map((paper) => (
                      <li key={paper} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                        {paper}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/exam/past-papers/${year.year}`}
                    className="inline-flex items-center mt-4 text-green-600 hover:text-green-700 font-medium text-sm"
                  >
                    查看真题
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">高频考点</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {highFrequencyPoints.map((category) => (
                <div
                  key={category.category}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Target className="h-5 w-5 mr-2 text-green-500" />
                    {category.category}
                  </h3>
                  <div className="space-y-3">
                    {category.points.map((point) => (
                      <div
                        key={point.name}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center">
                          <span className="font-medium text-gray-900">{point.name}</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                            point.frequency === '高频' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {point.frequency}
                          </span>
                          <span className="text-sm text-gray-500">{point.count}题</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">模拟测试</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {mockTests.map((test) => (
                <div
                  key={test.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-bold text-gray-900">{test.title}</h3>
                    <span className="bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full">
                      {test.status}
                    </span>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <AlertCircle className="h-4 w-4 mr-2" />
                      <span>类型：{test.type}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <BookOpen className="h-4 w-4 mr-2" />
                      <span>题目：{test.questions}道</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="h-4 w-4 mr-2" />
                      <span>时长：{test.duration}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      <span>难度：{test.difficulty}</span>
                    </div>
                  </div>
                  <Link
                    href={`/exam/past-papers/mock/${test.id}`}
                    className="inline-flex items-center text-green-600 hover:text-green-700 font-medium text-sm"
                  >
                    开始测试
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">解析技巧</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {analysisTips.map((tip) => (
                <div key={tip.title} className="bg-white rounded-xl shadow-md p-6">
                  <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{tip.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{tip.description}</p>
                  <ul className="space-y-2">
                    {tip.tips.map((t, index) => (
                      <li key={index} className="flex items-start text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                        {t}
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
            <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl p-8 text-white">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="mb-6 md:mb-0">
                  <h2 className="text-3xl font-bold mb-4">开始真题练习</h2>
                  <p className="text-green-100 max-w-xl">
                    通过历年真题练习，熟悉考试题型，提高解题能力。
                  </p>
                </div>
                <div className="flex space-x-4">
                  <Link
                    href="/exam/xingce"
                    className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors flex items-center"
                  >
                    <Target className="h-5 w-5 mr-2" />
                    行测学习
                  </Link>
                  <Link
                    href="/exam/shenlun"
                    className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors flex items-center"
                  >
                    <BookOpen className="h-5 w-5 mr-2" />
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