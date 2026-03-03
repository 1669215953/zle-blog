import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Target, ArrowRight, Clock, CheckCircle, BookOpen, Zap } from 'lucide-react';

export default function XingcePage() {
  const questionTypes = [
    {
      id: 'yuanyan',
      name: '言语理解',
      icon: '📖',
      description: '考查语言文字的理解和运用能力',
      subtypes: ['逻辑填空', '片段阅读', '语句表达', '篇章阅读'],
      count: 120,
      difficulty: '中等',
    },
    {
      id: 'shuliang',
      name: '数量关系',
      icon: '🔢',
      description: '考查数学运算和逻辑推理能力',
      subtypes: ['数字推理', '数学运算', '资料分析'],
      count: 85,
      difficulty: '困难',
    },
    {
      id: 'panduan',
      name: '判断推理',
      icon: '🧠',
      description: '考查逻辑思维和判断能力',
      subtypes: ['图形推理', '定义判断', '类比推理', '逻辑判断'],
      count: 110,
      difficulty: '中等',
    },
    {
      id: 'ziliao',
      name: '资料分析',
      icon: '📊',
      description: '考查数据分析和处理能力',
      subtypes: ['文字资料', '表格资料', '图形资料', '综合资料'],
      count: 75,
      difficulty: '中等',
    },
    {
      id: 'changshi',
      name: '常识判断',
      icon: '💡',
      description: '考查基础知识和综合素养',
      subtypes: ['政治', '经济', '法律', '历史', '文化', '科技'],
      count: 110,
      difficulty: '简单',
    },
  ];

  const solvingStrategies = [
    {
      type: '言语理解',
      strategies: [
        '抓住文段主旨',
        '注意逻辑关系',
        '排除干扰选项',
        '结合语境分析',
      ],
    },
    {
      type: '数量关系',
      strategies: [
        '掌握基本公式',
        '识别题型特征',
        '巧用代入排除',
        '注意时间分配',
      ],
    },
    {
      type: '判断推理',
      strategies: [
        '总结规律特征',
        '运用逻辑规则',
        '快速排除选项',
        '保持思维清晰',
      ],
    },
    {
      type: '资料分析',
      strategies: [
        '快速定位数据',
        '掌握计算技巧',
        '注意单位换算',
        '提高阅读速度',
      ],
    },
  ];

  const practiceTips = [
    {
      title: '制定学习计划',
      description: '合理安排学习时间，分阶段突破',
      tips: [
        '每天固定学习时间',
        '按题型分类练习',
        '定期进行模拟测试',
        '及时总结错题',
      ],
    },
    {
      title: '掌握解题技巧',
      description: '学习各类题型的解题方法和技巧',
      tips: [
        '总结题型规律',
        '记忆常用公式',
        '练习快速计算',
        '提高阅读速度',
      ],
    },
    {
      title: '模拟实战演练',
      description: '通过模拟考试熟悉考试节奏',
      tips: [
        '严格按照考试时间',
        '模拟真实考试环境',
        '训练答题速度',
        '调整考试心态',
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-3 mb-4">
              <Target className="h-10 w-10" />
              <h1 className="text-4xl md:text-5xl font-bold">行测</h1>
            </div>
            <p className="text-xl text-orange-100 max-w-3xl">
              系统学习行测各题型，掌握解题技巧，快速提分
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">题型分类</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {questionTypes.map((type) => (
                <div
                  key={type.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <span className="text-3xl">{type.icon}</span>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{type.name}</h3>
                        <p className="text-sm text-gray-500">{type.count} 道题目</p>
                      </div>
                    </div>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      type.difficulty === '简单' ? 'bg-green-100 text-green-700' :
                      type.difficulty === '中等' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {type.difficulty}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{type.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {type.subtypes.map((subtype) => (
                      <span
                        key={subtype}
                        className="text-xs bg-orange-50 text-orange-700 px-2 py-1 rounded-full"
                      >
                        {subtype}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/exam/xingce/${type.id}`}
                    className="inline-flex items-center text-orange-600 hover:text-orange-700 font-medium text-sm"
                  >
                    开始练习
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">解题策略</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {solvingStrategies.map((item) => (
                <div
                  key={item.type}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Zap className="h-5 w-5 mr-2 text-orange-500" />
                    {item.type}
                  </h3>
                  <ul className="space-y-2">
                    {item.strategies.map((strategy, index) => (
                      <li key={index} className="flex items-start text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 mr-2 mt-0.5 text-orange-500 flex-shrink-0" />
                        {strategy}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">备考建议</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {practiceTips.map((tip) => (
                <div key={tip.title} className="bg-white rounded-xl shadow-md p-6">
                  <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <Clock className="h-6 w-6 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{tip.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{tip.description}</p>
                  <ul className="space-y-2">
                    {tip.tips.map((t, index) => (
                      <li key={index} className="flex items-start text-xs text-gray-600">
                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2 mt-1.5 flex-shrink-0"></span>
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
            <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 text-white">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="mb-6 md:mb-0">
                  <h2 className="text-3xl font-bold mb-4">开始行测备考</h2>
                  <p className="text-orange-100 max-w-xl">
                    系统学习行测各题型，掌握解题技巧，快速提分。
                  </p>
                </div>
                <div className="flex space-x-4">
                  <Link
                    href="/exam/shenlun"
                    className="bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors flex items-center"
                  >
                    <BookOpen className="h-5 w-5 mr-2" />
                    申论学习
                  </Link>
                  <Link
                    href="/exam/past-papers"
                    className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-orange-600 transition-colors flex items-center"
                  >
                    <Target className="h-5 w-5 mr-2" />
                    真题解析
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