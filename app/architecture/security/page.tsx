import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Shield, ArrowRight, CheckCircle, BookOpen, AlertTriangle, Lock } from 'lucide-react';

export default function SecurityPage() {
  const securityAreas = [
    {
      title: '身份认证',
      icon: '🔐',
      description: '确保用户身份的真实性和合法性',
      techniques: [
        '多因素认证',
        'OAuth 2.0',
        'JWT Token',
        '单点登录',
        '会话管理',
      ],
    },
    {
      title: '数据加密',
      icon: '🔒',
      description: '保护数据在传输和存储过程中的安全',
      techniques: [
        '传输加密',
        '存储加密',
        '端到端加密',
        '密钥管理',
        '数字签名',
      ],
    },
    {
      title: '访问控制',
      icon: '🛡️',
      description: '控制用户对系统资源的访问权限',
      techniques: [
        'RBAC模型',
        'ABAC模型',
        '最小权限原则',
        '权限审计',
        '动态授权',
      ],
    },
    {
      title: '安全审计',
      icon: '📋',
      description: '记录和监控系统安全相关事件',
      techniques: [
        '日志记录',
        '行为分析',
        '异常检测',
        '合规审计',
        '取证分析',
      ],
    },
  ];

  const securityThreats = [
    {
      name: 'SQL注入',
      description: '通过恶意SQL语句攻击数据库',
      impact: '数据泄露、数据篡改',
      prevention: '参数化查询、输入验证',
      severity: '高危',
    },
    {
      name: 'XSS攻击',
      description: '跨站脚本攻击，注入恶意脚本',
      impact: '窃取用户信息、劫持会话',
      prevention: '输出编码、CSP策略',
      severity: '高危',
    },
    {
      name: 'CSRF攻击',
      description: '跨站请求伪造，伪造用户请求',
      impact: '未授权操作、数据篡改',
      prevention: 'CSRF Token、同源检测',
      severity: '中危',
    },
    {
      name: 'DDoS攻击',
      description: '分布式拒绝服务攻击',
      impact: '服务不可用、业务中断',
      prevention: '流量清洗、限流防护',
      severity: '高危',
    },
  ];

  const securityChecklist = [
    {
      category: '网络安全',
      items: [
        '使用HTTPS加密传输',
        '配置防火墙规则',
        '实施网络隔离',
        '定期更新安全补丁',
        '监控网络流量',
      ],
    },
    {
      category: '应用安全',
      items: [
        '实施输入验证',
        '使用参数化查询',
        '配置安全响应头',
        '实施CSP策略',
        '定期代码审计',
      ],
    },
    {
      category: '数据安全',
      items: [
        '敏感数据加密存储',
        '实施数据备份',
        '定期数据脱敏',
        '控制数据访问权限',
        '建立数据销毁机制',
      ],
    },
    {
      category: '运维安全',
      items: [
        '最小权限原则',
        '定期更换密码',
        '实施双因素认证',
        '记录操作日志',
        '定期安全演练',
      ],
    },
  ];

  const codeExamples = [
    {
      title: '密码加密存储',
      language: 'Python',
      code: `import bcrypt

# 加密密码
def hash_password(password):
    salt = bcrypt.gensalt()
    hashed = bcrypt.hashpw(password.encode('utf-8'), salt)
    return hashed

# 验证密码
def verify_password(password, hashed):
    return bcrypt.checkpw(
        password.encode('utf-8'),
        hashed
    )

# 使用示例
hashed = hash_password("user_password")
is_valid = verify_password("user_password", hashed)`,
    },
    {
      title: 'JWT Token生成',
      language: 'Python',
      code: `import jwt
from datetime import datetime, timedelta

# 生成Token
def generate_token(user_id):
    payload = {
        'user_id': user_id,
        'exp': datetime.utcnow() + timedelta(hours=24),
        'iat': datetime.utcnow()
    }
    token = jwt.encode(
        payload,
        'your-secret-key',
        algorithm='HS256'
    )
    return token

# 验证Token
def verify_token(token):
    try:
        payload = jwt.decode(
            token,
            'your-secret-key',
            algorithms=['HS256']
        )
        return payload
    except jwt.ExpiredSignatureError:
        return None`,
    },
    {
      title: '输入验证',
      language: 'Python',
      code: `import re

# 验证邮箱
def validate_email(email):
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$'
    return re.match(pattern, email) is not None

# 验证密码强度
def validate_password(password):
    if len(password) < 8:
        return False
    if not re.search(r'[A-Z]', password):
        return False
    if not re.search(r'[a-z]', password):
        return False
    if not re.search(r'[0-9]', password):
        return False
    return True`,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-r from-red-500 to-pink-500 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-3 mb-4">
              <Shield className="h-10 w-10" />
              <h1 className="text-4xl md:text-5xl font-bold">安全考量</h1>
            </div>
            <p className="text-xl text-red-100 max-w-3xl">
              构建安全可靠的系统架构，保护数据和用户隐私
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">安全领域</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {securityAreas.map((area, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-start space-x-4">
                    <div className="bg-red-100 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">{area.icon}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{area.title}</h3>
                      <p className="text-gray-600 mb-4">{area.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {area.techniques.map((technique) => (
                          <span
                            key={technique}
                            className="text-xs bg-red-50 text-red-700 px-2 py-1 rounded-full"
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

            <h2 className="text-3xl font-bold text-gray-900 mb-8">安全威胁</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {securityThreats.map((threat) => (
                <div
                  key={threat.name}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="h-5 w-5 text-red-500" />
                      <h3 className="text-lg font-bold text-gray-900">{threat.name}</h3>
                    </div>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      threat.severity === '高危' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {threat.severity}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">{threat.description}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-red-50 p-2 rounded">
                      <p className="text-xs text-red-700 font-medium mb-1">影响</p>
                      <p className="text-xs text-gray-700">{threat.impact}</p>
                    </div>
                    <div className="bg-green-50 p-2 rounded">
                      <p className="text-xs text-green-700 font-medium mb-1">防护</p>
                      <p className="text-xs text-gray-700">{threat.prevention}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-8">安全检查清单</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {securityChecklist.map((category) => (
                <div
                  key={category.category}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Lock className="h-5 w-5 mr-2 text-red-500" />
                    {category.category}
                  </h3>
                  <ul className="space-y-2">
                    {category.items.map((item, index) => (
                      <li key={index} className="flex items-start text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 mr-2 mt-0.5 text-green-500 flex-shrink-0" />
                        {item}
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
            <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl p-8 text-white">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="mb-6 md:mb-0">
                  <h2 className="text-3xl font-bold mb-4">构建安全系统</h2>
                  <p className="text-red-100 max-w-xl">
                    掌握安全设计原则和最佳实践，保护系统和数据安全。
                  </p>
                </div>
                <div className="flex space-x-4">
                  <Link
                    href="/architecture/principles"
                    className="bg-white text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-red-50 transition-colors flex items-center"
                  >
                    <BookOpen className="h-5 w-5 mr-2" />
                    架构原则
                  </Link>
                  <Link
                    href="/architecture/case-studies"
                    className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-colors flex items-center"
                  >
                    <Shield className="h-5 w-5 mr-2" />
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