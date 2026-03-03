import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Layers, ArrowRight, CheckCircle, BookOpen, Code, Target } from 'lucide-react';

export default function PrinciplesPage() {
  const solidPrinciples = [
    {
      name: '单一职责原则',
      acronym: 'SRP',
      description: '一个类应该只有一个引起它变化的原因',
      example: '用户类只负责用户相关操作，不负责订单操作',
      benefit: '降低类的复杂度，提高可维护性',
    },
    {
      name: '开闭原则',
      acronym: 'OCP',
      description: '软件实体应该对扩展开放，对修改关闭',
      example: '通过接口和抽象类实现扩展，避免修改已有代码',
      benefit: '提高系统的稳定性和可扩展性',
    },
    {
      name: '里氏替换原则',
      acronym: 'LSP',
      description: '子类必须能够替换父类，且不影响程序正确性',
      example: '任何使用父类的地方都可以使用子类替换',
      benefit: '保证继承体系的正确性',
    },
    {
      name: '接口隔离原则',
      acronym: 'ISP',
      description: '客户端不应该依赖它不需要的接口',
      example: '将大接口拆分为多个小接口',
      benefit: '降低耦合度，提高灵活性',
    },
    {
      name: '依赖倒置原则',
      acronym: 'DIP',
      description: '高层模块不应该依赖低层模块，都应该依赖抽象',
      example: '通过依赖注入实现解耦',
      benefit: '提高系统的灵活性和可测试性',
    },
  ];

  const designPatterns = [
    {
      category: '创建型模式',
      patterns: [
        { name: '单例模式', description: '确保一个类只有一个实例' },
        { name: '工厂模式', description: '创建对象的工厂方法' },
        { name: '建造者模式', description: '分步骤创建复杂对象' },
        { name: '原型模式', description: '通过克隆创建对象' },
      ],
    },
    {
      category: '结构型模式',
      patterns: [
        { name: '适配器模式', description: '将一个接口转换为另一个接口' },
        { name: '装饰器模式', description: '动态地给对象添加功能' },
        { name: '代理模式', description: '为其他对象提供代理以控制访问' },
        { name: '外观模式', description: '为子系统中的一组接口提供统一接口' },
      ],
    },
    {
      category: '行为型模式',
      patterns: [
        { name: '观察者模式', description: '对象间的一对多依赖关系' },
        { name: '策略模式', description: '定义一系列算法，封装每个算法' },
        { name: '模板方法模式', description: '定义算法的骨架，将某些步骤延迟到子类' },
        { name: '责任链模式', description: '将请求沿着处理链传递' },
      ],
    },
  ];

  const architecturePatterns = [
    {
      name: '分层架构',
      description: '将系统划分为多个层次，每层负责特定功能',
      layers: ['表现层', '应用层', '领域层', '基础设施层'],
      useCase: '适合大多数企业级应用',
    },
    {
      name: '微服务架构',
      description: '将单一应用拆分为多个小型服务',
      layers: ['服务拆分', '服务通信', '服务发现', '配置管理'],
      useCase: '适合大型复杂系统',
    },
    {
      name: '事件驱动架构',
      description: '通过事件驱动的异步通信方式',
      layers: ['事件生产者', '事件总线', '事件消费者'],
      useCase: '适合高并发、松耦合系统',
    },
    {
      name: '六边形架构',
      description: '将应用核心与外部依赖隔离',
      layers: ['应用核心', '端口', '适配器'],
      useCase: '适合需要高度可测试性的系统',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-r from-green-500 to-emerald-500 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-3 mb-4">
              <Layers className="h-10 w-10" />
              <h1 className="text-4xl md:text-5xl font-bold">架构原则</h1>
            </div>
            <p className="text-xl text-green-100 max-w-3xl">
              掌握软件架构设计原则、设计模式和架构模式
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">SOLID原则</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {solidPrinciples.map((principle) => (
                <div
                  key={principle.acronym}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-bold text-gray-900">{principle.name}</h3>
                    <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded">
                      {principle.acronym}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">{principle.description}</p>
                  <div className="bg-green-50 p-3 rounded-lg mb-3">
                    <p className="text-xs text-green-700 font-medium mb-1">示例</p>
                    <p className="text-sm text-gray-700">{principle.example}</p>
                  </div>
                  <div className="flex items-start text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 mr-2 mt-0.5 text-green-500 flex-shrink-0" />
                    <span>{principle.benefit}</span>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">设计模式</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {designPatterns.map((category) => (
                <div
                  key={category.category}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{category.category}</h3>
                  <ul className="space-y-3">
                    {category.patterns.map((pattern, index) => (
                      <li key={index} className="flex items-start">
                        <div className="bg-green-100 p-1.5 rounded mr-3 flex-shrink-0">
                          <Code className="h-4 w-4 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{pattern.name}</p>
                          <p className="text-sm text-gray-600">{pattern.description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">架构模式</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {architecturePatterns.map((pattern) => (
                <div
                  key={pattern.name}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{pattern.name}</h3>
                  <p className="text-gray-600 mb-4">{pattern.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">核心组件</h4>
                    <div className="flex flex-wrap gap-2">
                      {pattern.layers.map((layer) => (
                        <span
                          key={layer}
                          className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full"
                        >
                          {layer}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-xs text-green-700 font-medium mb-1">适用场景</p>
                    <p className="text-sm text-gray-700">{pattern.useCase}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-8 text-white">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="mb-6 md:mb-0">
                  <h2 className="text-3xl font-bold mb-4">深入学习架构设计</h2>
                  <p className="text-green-100 max-w-xl">
                    掌握架构设计原则和模式，提升系统设计能力。
                  </p>
                </div>
                <div className="flex space-x-4">
                  <Link
                    href="/architecture/case-studies"
                    className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors flex items-center"
                  >
                    <BookOpen className="h-5 w-5 mr-2" />
                    案例分析
                  </Link>
                  <Link
                    href="/architecture/performance"
                    className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition-colors flex items-center"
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