import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Cpu, ArrowRight, Clock, Eye, Code, CheckCircle } from 'lucide-react';

export default function JavaPage() {
  const topics = [
    {
      id: 'syntax',
      title: 'Java语法基础',
      description: '学习Java的基本语法、变量、数据类型和运算符',
      level: '初级',
      articles: 10,
      topics: ['变量定义', '数据类型', '运算符', '类型转换', '数组'],
    },
    {
      id: 'control-flow',
      title: '控制流',
      description: '掌握if-else、switch、for、while等控制流语句',
      level: '初级',
      articles: 8,
      topics: ['if-else', 'switch', 'for循环', 'while循环', 'break/continue'],
    },
    {
      id: 'oop',
      title: '面向对象编程',
      description: '深入理解类、对象、继承、多态、封装等OOP概念',
      level: '中级',
      articles: 18,
      topics: ['类与对象', '继承', '多态', '封装', '抽象类', '接口'],
    },
    {
      id: 'collections',
      title: '集合框架',
      description: '学习Java集合框架的核心接口和实现类',
      level: '中级',
      articles: 12,
      topics: ['List接口', 'Set接口', 'Map接口', 'ArrayList', 'HashMap', 'HashSet'],
    },
    {
      id: 'exceptions',
      title: '异常处理',
      description: '掌握Java的异常处理机制和自定义异常',
      level: '中级',
      articles: 6,
      topics: ['try-catch', '异常类型', '自定义异常', 'throws', 'finally'],
    },
    {
      id: 'multithreading',
      title: '多线程编程',
      description: '学习Java多线程编程，包括线程创建、同步和通信',
      level: '高级',
      articles: 10,
      topics: ['线程创建', '线程同步', '线程通信', '线程池', '并发工具'],
    },
    {
      id: 'io',
      title: 'IO流',
      description: '掌握Java的输入输出流和文件操作',
      level: '中级',
      articles: 8,
      topics: ['字节流', '字符流', '文件操作', '缓冲流', '对象序列化'],
    },
  ];

  const codeExamples = [
    {
      title: '类定义示例',
      code: `public class Student {
    private String name;
    private int age;
    private List<Integer> scores;
    
    public Student(String name, int age) {
        this.name = name;
        this.age = age;
        this.scores = new ArrayList<>();
    }
    
    public void addScore(int score) {
        scores.add(score);
    }
    
    public double getAverage() {
        if (scores.isEmpty()) {
            return 0.0;
        }
        return scores.stream()
                   .mapToInt(Integer::intValue)
                   .average()
                   .orElse(0.0);
    }
    
    // Getters and Setters
    public String getName() { return name; }
    public int getAge() { return age; }
}`,
    },
    {
      title: '集合使用示例',
      code: `import java.util.*;

public class CollectionDemo {
    public static void main(String[] args) {
        // List示例
        List<String> list = new ArrayList<>();
        list.add("Java");
        list.add("Python");
        list.add("C++");
        
        // Map示例
        Map<String, Integer> map = new HashMap<>();
        map.put("Apple", 10);
        map.put("Banana", 20);
        map.put("Orange", 15);
        
        // 遍历Map
        for (Map.Entry<String, Integer> entry : map.entrySet()) {
            System.out.println(entry.getKey() + ": " + entry.getValue());
        }
    }
}`,
    },
    {
      title: '多线程示例',
      code: `public class ThreadDemo {
    public static void main(String[] args) {
        // 创建线程
        Thread thread1 = new Thread(() -> {
            for (int i = 0; i < 5; i++) {
                System.out.println("Thread 1: " + i);
                try {
                    Thread.sleep(1000);
                } catch (InterruptedException e) {
                    e.printStackTrace();
                }
            }
        });
        
        Thread thread2 = new Thread(() -> {
            for (int i = 0; i < 5; i++) {
                System.out.println("Thread 2: " + i);
                try {
                    Thread.sleep(1000);
                } catch (InterruptedException e) {
                    e.printStackTrace();
                }
            }
        });
        
        thread1.start();
        thread2.start();
    }
}`,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-r from-red-500 to-pink-500 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-3 mb-4">
              <Cpu className="h-10 w-10" />
              <h1 className="text-4xl md:text-5xl font-bold">Java基础教程</h1>
            </div>
            <p className="text-xl text-red-100 max-w-3xl">
              系统学习Java编程语言，掌握面向对象编程，构建企业级应用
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
                      topic.level === '初级' ? 'bg-green-100 text-green-700' :
                      topic.level === '中级' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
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
                        className="text-xs bg-red-50 text-red-700 px-2 py-1 rounded-full flex items-center"
                      >
                        <CheckCircle className="h-3 w-3 mr-1" />
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/programming/java/${topic.id}`}
                    className="inline-flex items-center text-red-600 hover:text-red-700 font-medium"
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
                    <span className="text-xs text-gray-400">Java</span>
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
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">为什么选择Java？</h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🏢</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">企业级应用</h3>
                <p className="text-gray-600 text-sm">广泛应用于企业级应用开发</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🛡️</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">安全稳定</h3>
                <p className="text-gray-600 text-sm">强类型检查，内存管理安全</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🔄</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">跨平台</h3>
                <p className="text-gray-600 text-sm">一次编写，到处运行</p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📚</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">生态丰富</h3>
                <p className="text-gray-600 text-sm">庞大的生态系统和社区支持</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}