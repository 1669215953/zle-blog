import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Download, Play, Settings, Code, ArrowRight, CheckCircle, Terminal } from 'lucide-react';

export default function ClaudeCodePage() {
  const installationSteps = [
    {
      step: 1,
      title: '系统要求',
      description: '确保你的系统满足最低要求',
      requirements: [
        '操作系统: Windows 10+, macOS 10.15+, Linux',
        'Python 3.8 或更高版本',
        'Node.js 16 或更高版本',
        '至少 4GB 可用内存',
      ],
    },
    {
      step: 2,
      title: '获取API密钥',
      description: '从Anthropic官网获取API密钥',
      requirements: [
        '访问 Anthropic 官网',
        '注册账号并登录',
        '在API设置中创建新的API密钥',
        '妥善保存API密钥',
      ],
    },
    {
      step: 3,
      title: '安装Claude Code',
      description: '使用npm或pip安装Claude Code',
      requirements: [
        '打开终端或命令行',
        '运行安装命令',
        '等待安装完成',
        '验证安装是否成功',
      ],
    },
    {
      step: 4,
      title: '配置环境',
      description: '配置Claude Code的环境变量',
      requirements: [
        '设置ANTHROPIC_API_KEY环境变量',
        '配置编辑器集成',
        '设置偏好选项',
        '测试配置是否正确',
      ],
    },
  ];

  const basicFeatures = [
    {
      title: '代码补全',
      description: '智能补全代码片段，提高编码效率',
      example: '输入函数名或变量名，自动补全相关代码',
    },
    {
      title: '代码解释',
      description: '解释复杂代码的逻辑和功能',
      example: '选中代码，询问AI解释其工作原理',
    },
    {
      title: 'Bug检测',
      description: '自动检测代码中的潜在错误',
      example: 'AI会标记可能的bug并提供修复建议',
    },
    {
      title: '代码重构',
      description: '优化代码结构，提高可读性',
      example: '请求AI重构代码以改善性能或可读性',
    },
  ];

  const advancedFeatures = [
    {
      title: '多文件理解',
      description: '理解整个项目的代码结构',
      example: '分析项目架构，提供优化建议',
    },
    {
      title: '测试生成',
      description: '自动生成单元测试代码',
      example: '为函数生成全面的测试用例',
    },
    {
      title: '文档生成',
      description: '自动生成代码文档和注释',
      example: '为类和函数生成详细的文档字符串',
    },
    {
      title: '性能优化',
      description: '分析代码性能并提供优化建议',
      example: '识别性能瓶颈，提供优化方案',
    },
  ];

  const codeExamples = [
    {
      title: '安装命令',
      language: 'bash',
      code: `# 使用npm安装
npm install -g @anthropic-ai/claude-code

# 使用pip安装
pip install claude-code

# 验证安装
claude-code --version`,
    },
    {
      title: '配置环境变量',
      language: 'bash',
      code: `# Linux/macOS
export ANTHROPIC_API_KEY="your-api-key-here"

# Windows (PowerShell)
$env:ANTHROPIC_API_KEY="your-api-key-here"

# Windows (CMD)
set ANTHROPIC_API_KEY=your-api-key-here`,
    },
    {
      title: '基本使用',
      language: 'bash',
      code: `# 启动Claude Code
claude-code

# 在编辑器中使用
# VSCode: Ctrl+Shift+P -> Claude Code
# JetBrains: 右键 -> Claude Code`,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-3 mb-4">
              <span className="text-4xl">🤖</span>
              <h1 className="text-4xl md:text-5xl font-bold">Claude Code</h1>
            </div>
            <p className="text-xl text-orange-100 max-w-3xl">
              Anthropic推出的AI代码生成工具，强大的代码理解和生成能力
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
                    <div className="bg-orange-100 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-lg font-bold text-orange-600">{step.step}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {step.requirements.map((req, index) => (
                      <li key={index} className="flex items-start text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 mr-2 mt-0.5 text-orange-500 flex-shrink-0" />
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
                    <div className="bg-orange-100 p-2 rounded-lg">
                      <Code className="h-5 w-5 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">{feature.description}</p>
                      <div className="bg-orange-50 p-3 rounded-lg">
                        <p className="text-xs text-orange-700 font-medium">示例</p>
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
                    <div className="bg-red-100 p-2 rounded-lg">
                      <Terminal className="h-5 w-5 text-red-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">{feature.description}</p>
                      <div className="bg-red-50 p-3 rounded-lg">
                        <p className="text-xs text-red-700 font-medium">示例</p>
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
            <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 text-white">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="mb-6 md:mb-0">
                  <h2 className="text-3xl font-bold mb-4">开始使用Claude Code</h2>
                  <p className="text-orange-100 max-w-xl">
                    按照上面的安装步骤，快速配置Claude Code，开启AI辅助编程之旅。
                  </p>
                </div>
                <div className="flex space-x-4">
                  <Link
                    href="/ai-tools/prompt-engineering"
                    className="bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors flex items-center"
                  >
                    <Settings className="h-5 w-5 mr-2" />
                    提示词工程
                  </Link>
                  <Link
                    href="/ai-tools/trae"
                    className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-orange-600 transition-colors flex items-center"
                  >
                    <Play className="h-5 w-5 mr-2" />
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