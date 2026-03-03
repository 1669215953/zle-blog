import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Code, ArrowRight, Clock, Eye, Zap, TrendingUp } from 'lucide-react';

export default function AlgorithmsPage() {
  const algorithmCategories = [
    {
      id: 'sorting',
      title: '排序算法',
      description: '各种排序算法的实现、时间复杂度和应用场景',
      algorithms: [
        { name: '冒泡排序', complexity: 'O(n²)', difficulty: '简单' },
        { name: '选择排序', complexity: 'O(n²)', difficulty: '简单' },
        { name: '插入排序', complexity: 'O(n²)', difficulty: '简单' },
        { name: '快速排序', complexity: 'O(n log n)', difficulty: '中等' },
        { name: '归并排序', complexity: 'O(n log n)', difficulty: '中等' },
        { name: '堆排序', complexity: 'O(n log n)', difficulty: '中等' },
      ],
    },
    {
      id: 'searching',
      title: '搜索算法',
      description: '线性搜索、二分搜索等搜索算法的实现和应用',
      algorithms: [
        { name: '线性搜索', complexity: 'O(n)', difficulty: '简单' },
        { name: '二分搜索', complexity: 'O(log n)', difficulty: '简单' },
        { name: '深度优先搜索', complexity: 'O(V+E)', difficulty: '中等' },
        { name: '广度优先搜索', complexity: 'O(V+E)', difficulty: '中等' },
      ],
    },
    {
      id: 'dynamic-programming',
      title: '动态规划',
      description: '动态规划思想、经典问题和优化技巧',
      algorithms: [
        { name: '斐波那契数列', complexity: 'O(n)', difficulty: '简单' },
        { name: '最长公共子序列', complexity: 'O(mn)', difficulty: '中等' },
        { name: '背包问题', complexity: 'O(nW)', difficulty: '中等' },
        { name: '最长递增子序列', complexity: 'O(n²)', difficulty: '困难' },
        { name: '编辑距离', complexity: 'O(mn)', difficulty: '困难' },
      ],
    },
    {
      id: 'greedy',
      title: '贪心算法',
      description: '贪心算法思想和经典应用场景',
      algorithms: [
        { name: '活动选择问题', complexity: 'O(n log n)', difficulty: '简单' },
        { name: '霍夫曼编码', complexity: 'O(n log n)', difficulty: '中等' },
        { name: '最小生成树', complexity: 'O(E log V)', difficulty: '中等' },
        { name: '最短路径', complexity: 'O(E + V log V)', difficulty: '中等' },
      ],
    },
    {
      id: 'graph',
      title: '图算法',
      description: '图的遍历、最短路径、最小生成树等图算法',
      algorithms: [
        { name: '图的遍历', complexity: 'O(V+E)', difficulty: '简单' },
        { name: 'Dijkstra算法', complexity: 'O(E + V log V)', difficulty: '中等' },
        { name: 'Floyd-Warshall', complexity: 'O(V³)', difficulty: '中等' },
        { name: '拓扑排序', complexity: 'O(V+E)', difficulty: '中等' },
        { name: '强连通分量', complexity: 'O(V+E)', difficulty: '困难' },
      ],
    },
    {
      id: 'string',
      title: '字符串算法',
      description: '字符串匹配、编辑距离等字符串处理算法',
      algorithms: [
        { name: '暴力匹配', complexity: 'O(mn)', difficulty: '简单' },
        { name: 'KMP算法', complexity: 'O(m+n)', difficulty: '中等' },
        { name: 'Rabin-Karp', complexity: 'O(mn)', difficulty: '中等' },
        { name: 'Boyer-Moore', complexity: 'O(mn)', difficulty: '困难' },
      ],
    },
  ];

  const codeExamples = [
    {
      title: '快速排序',
      language: 'Python',
      code: `def quick_sort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quick_sort(left) + middle + quick_sort(right)

# 使用示例
arr = [64, 34, 25, 12, 22, 11, 90]
sorted_arr = quick_sort(arr)
print("排序结果:", sorted_arr)`,
    },
    {
      title: '二分搜索',
      language: 'Python',
      code: `def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    
    return -1

# 使用示例
arr = [1, 3, 5, 7, 9, 11, 13, 15]
target = 7
result = binary_search(arr, target)
print(f"目标值 {target} 的索引: {result}")`,
    },
    {
      title: '动态规划 - 斐波那契',
      language: 'Python',
      code: `def fibonacci(n, memo={}):
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    
    memo[n] = fibonacci(n-1, memo) + fibonacci(n-2, memo)
    return memo[n]

# 使用示例
n = 10
result = fibonacci(n)
print(f"斐波那契数列第 {n} 项: {result}")`,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-r from-green-500 to-teal-500 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-3 mb-4">
              <Code className="h-10 w-10" />
              <h1 className="text-4xl md:text-5xl font-bold">算法讲解</h1>
            </div>
            <p className="text-xl text-green-100 max-w-3xl">
              系统学习经典算法，掌握算法思想和实现技巧
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">算法分类</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {algorithmCategories.map((category) => (
                <div
                  key={category.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{category.title}</h3>
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <div className="space-y-2">
                    {category.algorithms.map((algo, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
                      >
                        <span className="font-medium text-gray-800">{algo.name}</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                            {algo.complexity}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded ${
                            algo.difficulty === '简单' ? 'bg-green-100 text-green-700' :
                            algo.difficulty === '中等' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {algo.difficulty}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Link
                    href={`/programming/algorithms/${category.id}`}
                    className="inline-flex items-center mt-4 text-green-600 hover:text-green-700 font-medium"
                  >
                    查看详情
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
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">学习算法的重要性</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">提升效率</h3>
                <p className="text-gray-600">
                  优秀的算法能够显著提升程序运行效率，减少资源消耗
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">培养思维</h3>
                <p className="text-gray-600">
                  算法学习能够培养逻辑思维和问题解决能力
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Code className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">面试必备</h3>
                <p className="text-gray-600">
                  算法是技术面试的核心内容，掌握算法能提高面试通过率
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}