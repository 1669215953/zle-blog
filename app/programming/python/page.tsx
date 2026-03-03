import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { BookOpen, ArrowRight, Clock, Eye, Code, CheckCircle } from 'lucide-react';

export default function PythonPage() {
  const topics = [
    {
      id: 'variables',
      title: '变量与数据类型',
      description: '学习Python中的变量定义、命名规则和各种数据类型的使用',
      level: '初级',
      articles: 12,
      topics: ['变量定义', '数字类型', '字符串', '布尔值', '类型转换'],
    },
    {
      id: 'control-flow',
      title: '控制流语句',
      description: '掌握if条件判断、for循环、while循环等控制流语句',
      level: '初级',
      articles: 10,
      topics: ['if语句', 'for循环', 'while循环', 'break/continue', 'pass语句'],
    },
    {
      id: 'functions',
      title: '函数',
      description: '学习函数的定义、参数传递、返回值和作用域',
      level: '初级',
      articles: 8,
      topics: ['函数定义', '参数传递', '默认参数', '可变参数', 'lambda函数'],
    },
    {
      id: 'oop',
      title: '面向对象编程',
      description: '深入理解类、对象、继承、多态等面向对象概念',
      level: '中级',
      articles: 15,
      topics: ['类与对象', '属性与方法', '继承', '多态', '封装', '特殊方法'],
    },
    {
      id: 'modules',
      title: '模块与包',
      description: '学习如何创建和使用模块、包，以及Python标准库',
      level: '中级',
      articles: 6,
      topics: ['模块导入', '包管理', '标准库', '第三方库', '虚拟环境'],
    },
    {
      id: 'exceptions',
      title: '异常处理',
      description: '掌握try-except语句，学会优雅地处理程序中的异常',
      level: '中级',
      articles: 5,
      topics: ['try-except', '异常类型', '自定义异常', 'finally语句', '上下文管理器'],
    },
    {
      id: 'file-operations',
      title: '文件操作',
      description: '学习文件的读写操作，包括文本文件和二进制文件',
      level: '中级',
      articles: 7,
      topics: ['文件读写', '文件路径', '目录操作', 'CSV处理', 'JSON处理'],
    },
  ];

  const codeExamples = [
    {
      title: '变量定义示例',
      code: `name = "zle"
age = 25
is_student = True
score = 95.5

print(f"姓名: {name}")
print(f"年龄: {age}")
print(f"是否学生: {is_student}")
print(f"成绩: {score}")`,
    },
    {
      title: '函数定义示例',
      code: `def calculate_average(numbers):
    if not numbers:
        return 0
    return sum(numbers) / len(numbers)

scores = [85, 92, 78, 95, 88]
avg = calculate_average(scores)
print(f"平均分: {avg:.2f}")`,
    },
    {
      title: '类定义示例',
      code: `class Student:
    def __init__(self, name, age):
        self.name = name
        self.age = age
        self.scores = []
    
    def add_score(self, score):
        self.scores.append(score)
    
    def get_average(self):
        if not self.scores:
            return 0
        return sum(self.scores) / len(self.scores)

student = Student("张三", 20)
student.add_score(85)
student.add_score(92)
print(f"{student.name}的平均分: {student.get_average()}")`,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-3 mb-4">
              <BookOpen className="h-10 w-10" />
              <h1 className="text-4xl md:text-5xl font-bold">Python基础教程</h1>
            </div>
            <p className="text-xl text-yellow-100 max-w-3xl">
              系统学习Python编程语言，从基础语法到高级特性，掌握这门强大的编程语言
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">学习大纲</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {topics.map((topic) => (
                <div
                  key={topic.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{topic.title}</h3>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      topic.level === '初级' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {topic.level}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{topic.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span className="flex items-center">
                        <Code className="h-4 w-4 mr-1" />
                        {topic.articles} 篇文章
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {topic.topics.map((t) => (
                      <span
                        key={t}
                        className="text-xs bg-yellow-50 text-yellow-700 px-2 py-1 rounded-full flex items-center"
                      >
                        <CheckCircle className="h-3 w-3 mr-1" />
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/programming/python/${topic.id}`}
                    className="inline-flex items-center text-yellow-600 hover:text-yellow-700 font-medium"
                  >
                    开始学习
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Link>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">代码示例</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {codeExamples.map((example, index) => (
                <div
                  key={index}
                  className="bg-gray-900 rounded-xl overflow-hidden"
                >
                  <div className="bg-gray-800 px-4 py-3 flex items-center justify-between">
                    <h3 className="text-white font-medium">{example.title}</h3>
                    <span className="text-xs text-gray-400">Python</span>
                  </div>
                  <pre className="p-4 text-sm text-gray-300 overflow-x-auto">
                    <code>{example.code}</code>
                  </pre>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">为什么选择Python？</h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🚀</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">简单易学</h3>
                <p className="text-gray-600 text-sm">语法简洁清晰，适合初学者快速入门</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🔧</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">功能强大</h3>
                <p className="text-gray-600 text-sm">丰富的库和框架，支持多种应用场景</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🌐</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">应用广泛</h3>
                <p className="text-gray-600 text-sm">Web开发、数据分析、人工智能等领域</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">👥</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">社区活跃</h3>
                <p className="text-gray-600 text-sm">庞大的开发者社区，丰富的学习资源</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}