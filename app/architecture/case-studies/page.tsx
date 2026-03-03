import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Database, ArrowRight, CheckCircle, BookOpen, Target, Server } from 'lucide-react';

export default function CaseStudiesPage() {
  const caseStudies = [
    {
      title: '电商系统架构设计',
      description: '大型电商平台的整体架构设计',
      difficulty: '高级',
      duration: '45分钟',
      challenges: [
        '高并发订单处理',
        '分布式事务管理',
        '库存实时同步',
        '多租户数据隔离',
      ],
      solutions: [
        '微服务架构拆分',
        '消息队列异步处理',
        '分布式锁机制',
        '数据库分库分表',
      ],
      technologies: ['Spring Cloud', 'Redis', 'Kafka', 'MySQL', 'Elasticsearch'],
    },
    {
      title: '社交平台架构设计',
      description: '亿级用户社交平台的架构设计',
      difficulty: '高级',
      duration: '50分钟',
      challenges: [
        '海量数据存储',
        '实时消息推送',
        '内容推荐算法',
        '用户行为分析',
      ],
      solutions: [
        '分布式存储方案',
        'WebSocket长连接',
        '机器学习推荐',
        '大数据分析平台',
      ],
      technologies: ['Kubernetes', 'MongoDB', 'Flink', 'TensorFlow', 'ClickHouse'],
    },
    {
      title: '金融支付系统架构',
      description: '高安全性金融支付系统架构',
      difficulty: '高级',
      duration: '40分钟',
      challenges: [
        '交易一致性保证',
        '高可用性要求',
        '安全合规要求',
        '实时风控系统',
      ],
      solutions: [
        '分布式事务框架',
        '多活架构设计',
        '加密与脱敏',
        '实时风控引擎',
      ],
      technologies: ['Seata', 'Nacos', 'Vault', 'Drools', 'Prometheus'],
    },
  ];

  const designDecisions = [
    {
      category: '技术选型',
      decisions: [
        {
          title: '数据库选择',
          options: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'],
          factors: ['数据模型', '查询性能', '扩展性', '运维成本'],
        },
        {
          title: '消息队列',
          options: ['Kafka', 'RabbitMQ', 'RocketMQ', 'ActiveMQ'],
          factors: ['吞吐量', '可靠性', '延迟', '生态'],
        },
        {
          title: '服务框架',
          options: ['Spring Cloud', 'Dubbo', 'gRPC', 'Istio'],
          factors: ['成熟度', '性能', '易用性', '社区'],
        },
      ],
    },
    {
      category: '架构决策',
      decisions: [
        {
          title: '服务拆分',
          options: ['按业务拆分', '按数据拆分', '按功能拆分'],
          factors: ['业务边界', '数据一致性', '团队协作'],
        },
        {
          title: '部署策略',
          options: ['容器化部署', '虚拟机部署', 'Serverless'],
          factors: ['灵活性', '成本', '运维复杂度'],
        },
        {
          title: '监控方案',
          options: ['Prometheus', 'Zabbix', 'ELK Stack', 'SkyWalking'],
          factors: ['监控范围', '告警能力', '可视化'],
        },
      ],
    },
  ];

  const architectureDiagrams = [
    {
      title: '微服务架构图',
      description: '典型的微服务架构分层和组件',
      components: [
        'API Gateway',
        'Service Mesh',
        'Service Registry',
        'Config Center',
        'Message Queue',
        'Database',
        'Cache',
      ],
    },
    {
      title: '高并发架构图',
      description: '应对高并发场景的架构设计',
      components: [
        'Load Balancer',
        'CDN',
        'Redis Cluster',
        'Database Sharding',
        'Async Processing',
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-3 mb-4">
              <Database className="h-10 w-10" />
              <h1 className="text-4xl md:text-5xl font-bold">案例分析</h1>
            </div>
            <p className="text-xl text-blue-100 max-w-3xl">
              深入分析真实系统设计案例，学习架构决策过程
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">系统设计案例</h2>

            <div className="space-y-8 mb-12">
              {caseStudies.map((study, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{study.title}</h3>
                      <p className="text-gray-600">{study.description}</p>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full font-medium">
                        {study.difficulty}
                      </span>
                      <span className="text-gray-500 flex items-center">
                        <Server className="h-4 w-4 mr-1" />
                        {study.duration}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h4 className="font-bold text-gray-900 mb-3 flex items-center">
                        <Target className="h-5 w-5 mr-2 text-red-500" />
                        技术挑战
                      </h4>
                      <ul className="space-y-2">
                        {study.challenges.map((challenge, idx) => (
                          <li key={idx} className="flex items-start text-sm text-gray-600">
                            <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                            {challenge}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-900 mb-3 flex items-center">
                        <CheckCircle className="h-5 w-5 mr-2 text-green-500" />
                        解决方案
                      </h4>
                      <ul className="space-y-2">
                        {study.solutions.map((solution, idx) => (
                          <li key={idx} className="flex items-start text-sm text-gray-600">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                            {solution}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-900 mb-3">技术栈</h4>
                    <div className="flex flex-wrap gap-2">
                      {study.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <Link
                      href={`/architecture/case-studies/${index + 1}`}
                      className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
                    >
                      查看详细分析
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">架构决策</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {designDecisions.map((category) => (
                <div
                  key={category.category}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{category.category}</h3>
                  <div className="space-y-4">
                    {category.decisions.map((decision, idx) => (
                      <div key={idx} className="border-l-4 border-blue-500 pl-4">
                        <h4 className="font-medium text-gray-900 mb-2">{decision.title}</h4>
                        <div className="mb-2">
                          <p className="text-xs text-gray-500 mb-1">可选方案</p>
                          <div className="flex flex-wrap gap-1">
                            {decision.options.map((option) => (
                              <span
                                key={option}
                                className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded"
                              >
                                {option}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">考虑因素</p>
                          <div className="flex flex-wrap gap-1">
                            {decision.factors.map((factor) => (
                              <span
                                key={factor}
                                className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded"
                              >
                                {factor}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">架构图示例</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {architectureDiagrams.map((diagram, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{diagram.title}</h3>
                  <p className="text-gray-600 mb-4">{diagram.description}</p>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">核心组件</h4>
                    <div className="flex flex-wrap gap-2">
                      {diagram.components.map((component) => (
                        <span
                          key={component}
                          className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full"
                        >
                          {component}
                        </span>
                      ))}
                    </div>
                  </div>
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
                  <h2 className="text-3xl font-bold mb-4">深入学习系统设计</h2>
                  <p className="text-blue-100 max-w-xl">
                    通过真实案例分析，掌握系统设计的核心思路和方法。
                  </p>
                </div>
                <div className="flex space-x-4">
                  <Link
                    href="/architecture/principles"
                    className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center"
                  >
                    <BookOpen className="h-5 w-5 mr-2" />
                    架构原则
                  </Link>
                  <Link
                    href="/architecture/performance"
                    className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors flex items-center"
                  >
                    <Target className="h-5 w-5 mr-2" />
                    性能优化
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