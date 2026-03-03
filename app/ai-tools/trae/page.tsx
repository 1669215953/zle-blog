import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Download, Play, Settings, Code, ArrowRight, CheckCircle, Zap, Globe } from 'lucide-react';

export default function TraePage() {
  const installationSteps = [
    {
      step: 1,
      title: '系统要求',
      description: '确保你的系统满足最低要求',
      requirements: [
        '操作系统: Windows 10+, macOS 10.15+, Linux',
        'Node.js 16 或更高版本',
        '至少 2GB 可用内存',
        '稳定的网络连接',
      ],
    },
    {
      step: 2,
      title: '获取访问权限',
      description: '从Trae官网获取访问权限',
      requirements: [
        '访问 Trae 官网',
        '注册账号并登录',
        '申请API访问权限',
        '获取API密钥',
      ],
    },
    {
      step: 3,
      title: '安装Trae',
      description: '使用npm或yarn安装Trae',
      requirements: [
        '打开终端或命令行',
        '运行安装命令',
        '等待安装完成',
        '验证安装是否成功',
      ],
    },
    {
      step: 4,
      title: '配置编辑器',
      description: '在编辑器中配置Trae插件',
      requirements: [
        '安装编辑器插件',
        '配置API密钥',
        '设置偏好选项',
        '测试配置是否正确',
      ],
    },
  ];

  const basicFeatures = [
    {
      title: '快速代码生成',
      description: '根据描述快速生成代码片段',
      example: '输入"创建一个排序函数"，自动生成代码',
    },
    {
      title: '智能提示',
      description: '提供智能的代码补全和建议',
      example: '输入部分代码，AI自动补全剩余部分',
    },
    {
      title: '多语言支持',
      description: '支持多种编程语言',
      example: 'Python, JavaScript, Java, C++等',
    },
    {
      title: '项目分析',
      description: '分析项目结构和代码质量',
      example: '识别代码问题，提供改进建议',
    },
  ];

  const advancedFeatures = [
    {
      title: '上下文理解',
      description: '理解整个项目的上下文',
      example: '基于项目风格生成一致的代码',
    },
    {
      title: '代码转换',
      description: '在不同语言间转换代码',
      example: '将Python代码转换为JavaScript',
    },
    {
      title: '自动化测试',
      description: '生成自动化测试代码',
      example: '为函数生成单元测试',
    },
    {
      title: '性能分析',
      description: '分析代码性能瓶颈',
      example: '识别低效代码，提供优化建议',
    },
  ];

  const codeExamples = [
    {
      title: '安装命令',
      language: 'bash',
      code: `# 使用npm安装
npm install -g trae-ai

# 使用yarn安装
yarn global add trae-ai

# 验证安装
trae --version`,
    },
    {
      title: '配置API密钥',
      language: 'bash',
      code: `# 设置API密钥
trae config set api-key YOUR_API_KEY

# 验证配置
trae config list

# 测试连接
trae test`,
    },
    {
      title: '基本使用',
      language: 'bash',
      code: `# 启动Trae
trae start

# 生成代码
trae generate "创建一个快速排序函数"

# 分析代码
trae analyze ./src`,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-3 mb-4">
              <span className="text-4xl">⚡</span>
              <h1 className="text-4xl md:text-5xl font-bold">Trae</h1>
            </div>
            <p className="text-xl text-blue-100 max-w-3xl">
              现代化的AI辅助编程工具，快速生成代码，提升开发效率
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">安装步骤</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {installationSteps.map((step) => (
                <div
                  key={step.step}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="bg-blue-100 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-lg font-bold text-blue-600">{step.step}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {step.requirements.map((req, index) => (
                      <li key={index} className="flex items-start text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 mr-2 mt-0.5 text-blue-500 flex-shrink-0" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">基础功能</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {basicFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-start space-x-3 mb-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <Zap className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">{feature.description}</p>
                      <div className="bg-blue-50 p-3 rounded-lg">
                        <p className="text-xs text-blue-700 font-medium">示例</p>
                        <p className="text-sm text-gray-700">{feature.example}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">高级功能</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {advancedFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-start space-x-3 mb-3">
                    <div className="bg-cyan-100 p-2 rounded-lg">
                      <Globe className="h-5 w-5 text-cyan-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">{feature.description}</p>
                      <div className="bg-cyan-50 p-3 rounded-lg">
                        <p className="text-xs text-cyan-700 font-medium">示例</p>
                        <p className="text-sm text-gray-700">{feature.example}</p>
                      </div>
                    </div>
                  </div>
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
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-8 text-white">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="mb-6 md:mb-0">
                  <h2 className="text-3xl font-bold mb-4">开始使用Trae</h2>
                  <p className="text-blue-100 max-w-xl">
                    按照上面的安装步骤，快速配置Trae，提升你的开发效率。
                  </p>
                </div>
                <div className="flex space-x-4">
                  <Link
                    href="/ai-tools/prompt-engineering"
                    className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center"
                  >
                    <Settings className="h-5 w-5 mr-2" />
                    提示词工程
                  </Link>
                  <Link
                    href="/ai-tools/claude-code"
                    className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors flex items-center"
                  >
                    <Play className="h-5 w-5 mr-2" />
                    Claude Code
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