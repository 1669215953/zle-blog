import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Zap, ArrowRight, CheckCircle, BookOpen, Target, TrendingUp } from 'lucide-react';

export default function PerformancePage() {
  const optimizationAreas = [
    {
      title: '数据库优化',
      icon: '🗄️',
      description: '提升数据库查询性能和存储效率',
      techniques: [
        '索引优化',
        '查询优化',
        '分库分表',
        '读写分离',
        '连接池管理',
      ],
    },
    {
      title: '缓存策略',
      icon: '⚡',
      description: '使用缓存减少数据库访问压力',
      techniques: [
        '本地缓存',
        '分布式缓存',
        '缓存预热',
        '缓存穿透',
        '缓存雪崩',
      ],
    },
    {
      title: '异步处理',
      icon: '🔄',
      description: '通过异步处理提升系统吞吐量',
      techniques: [
        '消息队列',
        '异步任务',
        '事件驱动',
        '回调机制',
        '响应式编程',
      ],
    },
    {
      title: '负载均衡',
      icon: '⚖️',
      description: '合理分配请求，提升系统整体性能',
      techniques: [
        '硬件负载均衡',
        '软件负载均衡',
        '算法选择',
        '健康检查',
        '会话保持',
      ],
    },
  ];

  const performanceMetrics = [
    {
      name: '响应时间',
      description: '系统处理请求所需的时间',
      target: '< 200ms',
      importance: '用户体验的关键指标',
    },
    {
      name: '吞吐量',
      description: '系统单位时间内处理的请求数',
      target: '> 1000 QPS',
      importance: '衡量系统处理能力',
    },
    {
      name: '并发数',
      description: '系统能同时处理的连接数',
      target: '> 10000',
      importance: '系统容量的重要指标',
    },
    {
      name: '资源利用率',
      description: 'CPU、内存、磁盘等资源的使用情况',
      target: '< 80%',
      importance: '资源效率和成本控制',
    },
  ];

  const optimizationSteps = [
    {
      step: 1,
      title: '性能监控',
      description: '建立全面的性能监控系统',
      tasks: [
        '部署监控工具',
        '定义性能指标',
        '设置告警阈值',
        '建立监控面板',
      ],
    },
    {
      step: 2,
      title: '性能分析',
      description: '分析性能瓶颈和优化机会',
      tasks: [
        '收集性能数据',
        '分析热点代码',
        '识别慢查询',
        '定位资源瓶颈',
      ],
    },
    {
      step: 3,
      title: '优化实施',
      description: '实施针对性的优化措施',
      tasks: [
        '优化数据库查询',
        '引入缓存机制',
        '优化算法逻辑',
        '调整系统参数',
      ],
    },
    {
      step: 4,
      title: '效果验证',
      description: '验证优化效果并持续改进',
      tasks: [
        '进行压力测试',
        '对比优化前后',
        '总结优化经验',
        '建立优化文档',
      ],
    },
  ];

  const codeExamples = [
    {
      title: 'Redis缓存示例',
      language: 'Python',
      code: `import redis

# 连接Redis
r = redis.Redis(host='localhost', port=6379, db=0)

# 设置缓存
def get_user(user_id):
    # 先从缓存获取
    user = r.get(f'user:{user_id}')
    if user:
        return user
    
    # 缓存未命中，从数据库获取
    user = db.query_user(user_id)
    
    # 写入缓存，设置过期时间
    r.setex(f'user:{user_id}', 3600, user)
    return user`,
    },
    {
      title: '数据库索引优化',
      language: 'SQL',
      code: `-- 创建索引
CREATE INDEX idx_user_email ON users(email);
CREATE INDEX idx_order_date ON orders(created_at);

-- 查询优化
-- 优化前：全表扫描
SELECT * FROM orders WHERE created_at > '2026-01-01';

-- 优化后：使用索引
SELECT * FROM orders 
WHERE created_at > '2026-01-01'
ORDER BY created_at;

-- 复合索引
CREATE INDEX idx_user_status ON users(status, created_at);`,
    },
    {
      title: '异步任务处理',
      language: 'Python',
      code: `from celery import Celery

# 创建Celery应用
app = Celery('tasks', broker='redis://localhost:6379/0')

# 定义异步任务
@app.task
def send_email(to, subject, body):
    # 模拟发送邮件
    import time
    time.sleep(2)
    print(f"Email sent to {to}")

# 调用异步任务
send_email.delay('user@example.com', 'Hello', 'World')`,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-3 mb-4">
              <Zap className="h-10 w-10" />
              <h1 className="text-4xl md:text-5xl font-bold">性能优化</h1>
            </div>
            <p className="text-xl text-yellow-100 max-w-3xl">
              掌握系统性能优化的核心技术和最佳实践
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">优化领域</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {optimizationAreas.map((area, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-start space-x-4">
                    <div className="bg-yellow-100 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">{area.icon}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{area.title}</h3>
                      <p className="text-gray-600 mb-4">{area.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {area.techniques.map((technique) => (
                          <span
                            key={technique}
                            className="text-xs bg-yellow-50 text-yellow-700 px-2 py-1 rounded-full"
                          >
                            {technique}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">性能指标</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {performanceMetrics.map((metric) => (
                <div
                  key={metric.name}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="bg-yellow-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <TrendingUp className="h-6 w-6 text-yellow-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{metric.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{metric.description}</p>
                  <div className="bg-yellow-50 p-2 rounded-lg mb-2">
                    <p className="text-xs text-yellow-700 font-medium">目标值</p>
                    <p className="text-sm font-bold text-gray-900">{metric.target}</p>
                  </div>
                  <p className="text-xs text-gray-500">{metric.importance}</p>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">优化流程</h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
              {optimizationSteps.map((step) => (
                <div key={step.step} className="bg-white rounded-xl shadow-md p-6">
                  <div className="bg-yellow-100 w-10 h-10 rounded-full flex items-center justify-center mb-4">
                    <span className="text-lg font-bold text-yellow-600">{step.step}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{step.description}</p>
                  <ul className="space-y-1">
                    {step.tasks.map((task, idx) => (
                      <li key={idx} className="flex items-start text-xs text-gray-600">
                        <CheckCircle className="h-3 w-3 mr-1 mt-0.5 text-yellow-500 flex-shrink-0" />
                        {task}
                      </li>
                    ))}
                  </ul>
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
                    <span className="text-xs text-gray-400">{example.language}</span>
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
            <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl p-8 text-white">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="mb-6 md:mb-0">
                  <h2 className="text-3xl font-bold mb-4">开始性能优化之旅</h2>
                  <p className="text-yellow-100 max-w-xl">
                    掌握性能优化的核心技术和最佳实践，提升系统性能。
                  </p>
                </div>
                <div className="flex space-x-4">
                  <Link
                    href="/architecture/principles"
                    className="bg-white text-yellow-600 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-50 transition-colors flex items-center"
                  >
                    <BookOpen className="h-5 w-5 mr-2" />
                    架构原则
                  </Link>
                  <Link
                    href="/architecture/case-studies"
                    className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-yellow-600 transition-colors flex items-center"
                  >
                    <Target className="h-5 w-5 mr-2" />
                    案例分析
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