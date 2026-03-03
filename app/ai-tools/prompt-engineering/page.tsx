import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Lightbulb, ArrowRight, CheckCircle, Target, BookOpen, TrendingUp, Zap } from 'lucide-react';

export default function PromptEngineeringPage() {
  const coreConcepts = [
    {
      title: '提示词结构',
      description: '学习如何构建有效的提示词结构',
      components: [
        '角色设定',
        '任务描述',
        '上下文信息',
        '输出格式',
        '约束条件',
      ],
    },
    {
      title: '优化策略',
      description: '掌握提示词优化的关键策略',
      components: [
        '明确具体',
        '提供示例',
        '迭代改进',
        '测试验证',
        '持续优化',
      ],
    },
    {
      title: '最佳实践',
      description: '了解提示词工程的最佳实践',
      components: [
        '简洁明了',
        '避免歧义',
        '使用模板',
        '版本管理',
        '团队协作',
      ],
    },
  ];

  const promptTemplates = [
    {
      category: '代码生成',
      title: '生成函数',
      template: `角色：你是一个资深的软件工程师
任务：编写一个[函数名称]函数
要求：
1. 函数功能：[描述功能]
2. 输入参数：[列出参数]
3. 返回值：[描述返回值]
4. 使用[编程语言]语言
5. 添加必要的注释`,
      example: `角色：你是一个资深的软件工程师
任务：编写一个快速排序函数
要求：
1. 函数功能：对数组进行升序排序
2. 输入参数：一个整数数组
3. 返回值：排序后的数组
4. 使用Python语言
5. 添加必要的注释`,
    },
    {
      category: '代码解释',
      title: '解释代码',
      template: `角色：你是一个编程导师
任务：解释以下代码的工作原理
代码：
[粘贴代码]

请从以下几个方面进行解释：
1. 代码的整体功能
2. 关键步骤的逻辑
3. 使用的技术或算法
4. 可能的改进建议`,
      example: `角色：你是一个编程导师
任务：解释以下代码的工作原理
代码：
def quick_sort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quick_sort(left) + middle + quick_sort(right)

请从以下几个方面进行解释：
1. 代码的整体功能
2. 关键步骤的逻辑
3. 使用的技术或算法
4. 可能的改进建议`,
    },
    {
      category: 'Bug修复',
      title: '修复错误',
      template: `角色：你是一个代码审查专家
任务：找出并修复以下代码中的错误
代码：
[粘贴代码]

请提供：
1. 错误的描述
2. 错误的原因分析
3. 修复后的代码
4. 预防类似错误的建议`,
      example: `角色：你是一个代码审查专家
任务：找出并修复以下代码中的错误
代码：
def calculate_average(numbers):
    total = 0
    for num in numbers:
        total += num
    return total / len(numbers)

请提供：
1. 错误的描述
2. 错误的原因分析
3. 修复后的代码
4. 预防类似错误的建议`,
    },
  ];

  const optimizationTips = [
    {
      title: '明确具体',
      description: '提示词应该明确具体，避免模糊不清',
      bad: '写一个排序函数',
      good: '写一个Python快速排序函数，对整数数组进行升序排序',
    },
    {
      title: '提供上下文',
      description: '提供足够的上下文信息，帮助AI理解需求',
      bad: '优化这段代码',
      good: '优化这段Python代码，目标是提高执行速度，代码用于处理大量数据',
    },
    {
      title: '使用示例',
      description: '提供输入输出示例，帮助AI理解期望',
      bad: '创建一个函数',
      good: '创建一个函数，输入[1, 3, 2]，返回[1, 2, 3]',
    },
    {
      title: '迭代改进',
      description: '通过多次迭代不断优化提示词',
      bad: '一次完成，不修改',
      good: '根据输出结果，调整提示词，多次尝试',
    },
  ];

  const advancedTechniques = [
    {
      title: '思维链',
      description: '引导AI逐步思考，展示推理过程',
      technique: '在提示词中要求AI"逐步思考"或"展示你的推理过程"',
    },
    {
      title: '少样本学习',
      description: '提供少量示例，帮助AI理解模式',
      technique: '在提示词中包含2-3个输入输出示例',
    },
    {
      title: '角色扮演',
      description: '设定AI的角色，影响其回答风格',
      technique: '在提示词开头明确AI的角色和身份',
    },
    {
      title: '约束条件',
      description: '设置明确的约束条件，控制输出范围',
      technique: '明确指定输出的格式、长度、风格等要求',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-r from-purple-500 to-pink-500 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-3 mb-4">
              <Lightbulb className="h-10 w-10" />
              <h1 className="text-4xl md:text-5xl font-bold">提示词工程</h1>
            </div>
            <p className="text-xl text-purple-100 max-w-3xl">
              掌握提示词设计和优化技巧，获得更好的AI输出效果
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">核心概念</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {coreConcepts.map((concept, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <Target className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{concept.title}</h3>
                  <p className="text-gray-600 mb-4">{concept.description}</p>
                  <ul className="space-y-2">
                    {concept.components.map((component, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 mr-2 mt-0.5 text-purple-500 flex-shrink-0" />
                        {component}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">提示词模板</h2>

            <div className="space-y-8 mb-12">
              {promptTemplates.map((template, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-xs font-medium bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                        {template.category}
                      </span>
                      <h3 className="text-xl font-bold text-gray-900 mt-2">{template.title}</h3>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">模板结构</h4>
                    <div className="bg-gray-900 rounded-lg p-4">
                      <pre className="text-sm text-gray-300 whitespace-pre-wrap">
                        {template.template}
                      </pre>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">使用示例</h4>
                    <div className="bg-purple-50 rounded-lg p-4">
                      <pre className="text-sm text-gray-700 whitespace-pre-wrap">
                        {template.example}
                      </pre>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">优化技巧</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {optimizationTips.map((tip, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-start space-x-3 mb-3">
                    <div className="bg-purple-100 p-2 rounded-lg">
                      <Zap className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{tip.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">{tip.description}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="bg-red-50 p-3 rounded-lg">
                      <p className="text-xs text-red-700 font-medium mb-1">❌ 不好的示例</p>
                      <p className="text-sm text-gray-700">{tip.bad}</p>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg">
                      <p className="text-xs text-green-700 font-medium mb-1">✅ 好的示例</p>
                      <p className="text-sm text-gray-700">{tip.good}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">高级技巧</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {advancedTechniques.map((technique, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-start space-x-3 mb-3">
                    <div className="bg-pink-100 p-2 rounded-lg">
                      <TrendingUp className="h-5 w-5 text-pink-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{technique.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">{technique.description}</p>
                      <div className="bg-pink-50 p-3 rounded-lg">
                        <p className="text-xs text-pink-700 font-medium mb-1">应用方法</p>
                        <p className="text-sm text-gray-700">{technique.technique}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-8 text-white">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="mb-6 md:mb-0">
                  <h2 className="text-3xl font-bold mb-4">开始学习提示词工程</h2>
                  <p className="text-purple-100 max-w-xl">
                    掌握提示词工程的核心概念和优化技巧，提升AI工具的使用效果。
                  </p>
                </div>
                <div className="flex space-x-4">
                  <Link
                    href="/ai-tools/claude-code"
                    className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors flex items-center"
                  >
                    <BookOpen className="h-5 w-5 mr-2" />
                    Claude Code
                  </Link>
                  <Link
                    href="/ai-tools/trae"
                    className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors flex items-center"
                  >
                    <Zap className="h-5 w-5 mr-2" />
                    Trae工具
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