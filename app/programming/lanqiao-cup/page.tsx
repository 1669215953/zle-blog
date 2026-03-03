import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Trophy, ArrowRight, Clock, Eye, Award, Target, BookOpen } from 'lucide-react';

export default function LanqiaoCupPage() {
  const problemTypes = [
    {
      id: 'basic',
      title: '基础题型',
      description: '适合初学者的基础题目，涵盖基本语法和简单算法',
      count: 45,
      difficulty: '简单',
      examples: ['斐波那契数列', '水仙花数', '回文数', '素数判断', '最大公约数'],
    },
    {
      id: 'algorithm',
      title: '算法题型',
      description: '需要运用特定算法解决的问题，包括排序、搜索等',
      count: 38,
      difficulty: '中等',
      examples: ['快速排序', '二分查找', '动态规划', '贪心算法', '深度优先搜索'],
    },
    {
      id: 'advanced',
      title: '进阶题型',
      description: '综合性强、难度较高的题目，需要深入思考和优化',
      count: 27,
      difficulty: '困难',
      examples: ['图论问题', '数论问题', '组合数学', '字符串处理', '最优化问题'],
    },
  ];

  const classicProblems = [
    {
      title: '斐波那契数列',
      year: '2024',
      difficulty: '简单',
      description: '求斐波那契数列的第n项，注意大数处理',
      solution: '使用动态规划或矩阵快速幂优化',
      complexity: 'O(n) 或 O(log n)',
      code: `def fibonacci(n):
    if n <= 1:
        return n
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b`,
    },
    {
      title: '回文数',
      year: '2023',
      difficulty: '简单',
      description: '判断一个数是否为回文数',
      solution: '将数字转换为字符串，比较首尾字符',
      complexity: 'O(n)',
      code: `def is_palindrome(n):
    s = str(n)
    return s == s[::-1]`,
    },
    {
      title: '最大公约数',
      year: '2023',
      difficulty: '简单',
      description: '求两个数的最大公约数',
      solution: '使用欧几里得算法',
      complexity: 'O(log(min(a,b)))',
      code: `def gcd(a, b):
    while b:
        a, b = b, a % b
    return a`,
    },
  ];

  const learningPath = [
    {
      step: 1,
      title: '基础语法',
      description: '掌握编程语言基础语法',
      topics: ['变量与数据类型', '控制流语句', '函数定义', '数组与字符串'],
    },
    {
      step: 2,
      title: '基础算法',
      description: '学习常用基础算法',
      topics: ['排序算法', '搜索算法', '递归与分治', '动态规划入门'],
    },
    {
      step: 3,
      title: '真题练习',
      description: '通过历年真题提升能力',
      topics: ['历年真题刷题', '错题总结', '解题技巧', '时间优化'],
    },
    {
      step: 4,
      title: '模拟竞赛',
      description: '进行模拟考试训练',
      topics: ['模拟测试', '时间管理', '策略调整', '心态调整'],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-3 mb-4">
              <Trophy className="h-10 w-10" />
              <h1 className="text-4xl md:text-5xl font-bold">蓝桥杯竞赛</h1>
            </div>
            <p className="text-xl text-purple-100 max-w-3xl">
              系统学习蓝桥杯竞赛知识，掌握解题技巧，提升竞赛能力
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">题型分类</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {problemTypes.map((type) => (
                <div
                  key={type.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{type.title}</h3>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      type.difficulty === '简单' ? 'bg-green-100 text-green-700' :
                      type.difficulty === '中等' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {type.difficulty}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{type.description}</p>
                  <div className="flex items-center mb-4 text-sm text-gray-500">
                    <Award className="h-4 w-4 mr-1" />
                    {type.count} 道题目
                  </div>
                  <div className="space-y-2 mb-4">
                    {type.examples.map((example, index) => (
                      <div
                        key={index}
                        className="flex items-center text-sm text-gray-700"
                      >
                        <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mr-2"></span>
                        {example}
                      </div>
                    ))}
                  </div>
                  <Link
                    href={`/programming/lanqiao-cup/${type.id}`}
                    className="inline-flex items-center text-purple-600 hover:text-purple-700 font-medium"
                  >
                    查看题目
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">经典题型解析</h2>

            <div className="space-y-6 mb-12">
              {classicProblems.map((problem, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{problem.title}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {problem.year}年
                        </span>
                        <span className={`px-2 py-1 rounded-full ${
                          problem.difficulty === '简单' ? 'bg-green-100 text-green-700' :
                          problem.difficulty === '中等' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {problem.difficulty}
                        </span>
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">
                      <Eye className="h-4 w-4 inline mr-1" />
                      {Math.floor(Math.random() * 1000) + 500}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{problem.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium text-gray-900 mb-2">解题思路</h4>
                      <p className="text-sm text-gray-600">{problem.solution}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium text-gray-900 mb-2">时间复杂度</h4>
                      <p className="text-sm text-gray-600">{problem.complexity}</p>
                    </div>
                  </div>

                  <div className="bg-gray-900 rounded-lg overflow-hidden">
                    <div className="bg-gray-800 px-4 py-2 flex items-center justify-between">
                      <span className="text-white text-sm font-medium">代码实现</span>
                      <span className="text-xs text-gray-400">Python</span>
                    </div>
                    <pre className="p-4 text-sm text-gray-300 overflow-x-auto">
                      <code>{problem.code}</code>
                    </pre>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">学习路径</h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {learningPath.map((step) => (
                <div key={step.step} className="bg-white rounded-xl shadow-md p-6">
                  <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <span className="text-2xl font-bold text-purple-600">{step.step}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{step.description}</p>
                  <ul className="space-y-2">
                    {step.topics.map((topic, index) => (
                      <li key={index} className="flex items-start text-sm text-gray-600">
                        <Target className="h-4 w-4 mr-2 mt-0.5 text-purple-500 flex-shrink-0" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl p-8 text-white">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="mb-6 md:mb-0">
                  <h2 className="text-3xl font-bold mb-4">开始你的蓝桥杯之旅</h2>
                  <p className="text-purple-100 max-w-xl">
                    系统学习蓝桥杯竞赛知识，掌握解题技巧，提升竞赛能力。从基础到进阶，循序渐进地提升你的编程水平。
                  </p>
                </div>
                <div className="flex space-x-4">
                  <Link
                    href="/programming/python"
                    className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors flex items-center"
                  >
                    <BookOpen className="h-5 w-5 mr-2" />
                    开始学习
                  </Link>
                  <Link
                    href="/programming/algorithms"
                    className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors flex items-center"
                  >
                    <Award className="h-5 w-5 mr-2" />
                    查看算法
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