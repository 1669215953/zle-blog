import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { FileText, ArrowRight, CheckCircle, BookOpen, Target, TrendingUp } from 'lucide-react';

export default function ShenlunPage() {
  const writingSkills = [
    {
      title: '审题立意',
      description: '准确理解题目要求，确定文章立意',
      skills: [
        '抓住关键词',
        '理解材料主旨',
        '确定中心论点',
        '提炼分论点',
      ],
    },
    {
      title: '结构布局',
      description: '合理安排文章结构，使文章层次清晰',
      skills: [
        '开头引入',
        '论证展开',
        '过渡衔接',
        '结尾升华',
      ],
    },
    {
      title: '论证方法',
      description: '运用多种论证方法，增强说服力',
      skills: [
        '举例论证',
        '道理论证',
        '对比论证',
        '因果论证',
      ],
    },
    {
      title: '语言表达',
      description: '提升语言表达能力，使文章更有文采',
      skills: [
        '用词准确',
        '句式多样',
        '修辞恰当',
        '逻辑严密',
      ],
    },
  ];

  const hotTopics = [
    {
      title: '数字化转型',
      description: '数字经济、智能制造、智慧城市等',
      keywords: ['数字经济', '智能制造', '智慧城市', '产业升级'],
      importance: '高频',
    },
    {
      title: '乡村振兴',
      description: '农业现代化、农村发展、农民增收',
      keywords: ['农业现代化', '农村发展', '农民增收', '乡村治理'],
      importance: '高频',
    },
    {
      title: '绿色发展',
      description: '生态文明建设、碳达峰碳中和',
      keywords: ['生态文明', '碳达峰', '碳中和', '绿色转型'],
      importance: '高频',
    },
    {
      title: '科技创新',
      description: '科技自立自强、创新驱动发展',
      keywords: ['科技自立', '创新驱动', '核心技术', '人才培养'],
      importance: '高频',
    },
  ];

  const essayExamples = [
    {
      title: '以数字化赋能高质量发展',
      type: '议论文',
      wordCount: 1200,
      score: 85,
      structure: ['引言：数字化时代背景', '分论点1：促进产业升级', '分论点2：提升治理效能', '分论点3：改善民生服务', '结论：展望未来'],
    },
    {
      title: '推进乡村振兴 共绘美好画卷',
      type: '议论文',
      wordCount: 1100,
      score: 82,
      structure: ['引言：乡村振兴战略意义', '分论点1：产业振兴是基础', '分论点2：人才振兴是关键', '分论点3：文化振兴是灵魂', '结论：全面推进乡村振兴'],
    },
  ];

  const scoringCriteria = [
    {
      category: '立意',
      description: '文章立意是否准确、深刻、新颖',
      criteria: ['立意准确', '观点鲜明', '思想深刻', '富有新意'],
      weight: 25,
    },
    {
      category: '结构',
      description: '文章结构是否完整、合理、清晰',
      criteria: ['结构完整', '层次分明', '逻辑严密', '过渡自然'],
      weight: 25,
    },
    {
      category: '论证',
      description: '论证是否充分、有力、有说服力',
      criteria: ['论据充分', '论证有力', '方法多样', '逻辑清晰'],
      weight: 30,
    },
    {
      category: '语言',
      description: '语言表达是否准确、流畅、有文采',
      criteria: ['用词准确', '语句通顺', '表达流畅', '富有文采'],
      weight: 20,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-3 mb-4">
              <FileText className="h-10 w-10" />
              <h1 className="text-4xl md:text-5xl font-bold">申论</h1>
            </div>
            <p className="text-xl text-blue-100 max-w-3xl">
              掌握申论写作技巧，提升写作能力，写出高分文章
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">写作技能</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {writingSkills.map((skill) => (
                <div
                  key={skill.title}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{skill.title}</h3>
                  <p className="text-gray-600 mb-4">{skill.description}</p>
                  <ul className="space-y-2">
                    {skill.skills.map((item, index) => (
                      <li key={index} className="flex items-start text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 mr-2 mt-0.5 text-blue-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">热点话题</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {hotTopics.map((topic) => (
                <div
                  key={topic.title}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{topic.title}</h3>
                    <span className="bg-blue-100 text-blue-700 text-xs font-medium px-2 py-1 rounded-full">
                      {topic.importance}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{topic.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {topic.keywords.map((keyword) => (
                      <span
                        key={keyword}
                        className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">范文示例</h2>

            <div className="space-y-6 mb-12">
              {essayExamples.map((essay) => (
                <div
                  key={essay.title}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{essay.title}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>类型：{essay.type}</span>
                        <span>字数：{essay.wordCount}</span>
                        <span className="text-blue-600 font-medium">得分：{essay.score}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">文章结构</h4>
                    <ul className="space-y-1">
                      {essay.structure.map((item, index) => (
                        <li key={index} className="flex items-start text-sm text-gray-600">
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <Link
                      href={`/exam/shenlun/${essay.title}`}
                      className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm"
                    >
                      查看全文
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">评分标准</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {scoringCriteria.map((criteria) => (
                <div
                  key={criteria.category}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{criteria.category}</h3>
                    <span className="bg-blue-100 text-blue-700 text-sm font-bold px-3 py-1 rounded-full">
                      {criteria.weight}%
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{criteria.description}</p>
                  <ul className="space-y-2">
                    {criteria.criteria.map((item, index) => (
                      <li key={index} className="flex items-start text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 mr-2 mt-0.5 text-blue-500 flex-shrink-0" />
                        {item}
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
            <div className="bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl p-8 text-white">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="mb-6 md:mb-0">
                  <h2 className="text-3xl font-bold mb-4">提升申论写作能力</h2>
                  <p className="text-blue-100 max-w-xl">
                    系统学习申论写作技巧，掌握热点话题，写出高分文章。
                  </p>
                </div>
                <div className="flex space-x-4">
                  <Link
                    href="/exam/xingce"
                    className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center"
                  >
                    <Target className="h-5 w-5 mr-2" />
                    行测学习
                  </Link>
                  <Link
                    href="/exam/past-papers"
                    className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors flex items-center"
                  >
                    <BookOpen className="h-5 w-5 mr-2" />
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