'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Search, Filter, Clock, Eye, ArrowRight, X } from 'lucide-react';
import { articles, categories, searchArticles, getArticlesByCategory } from '@/data/articles';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('');

  const filteredArticles = articles.filter(article => {
    const matchesQuery = !query || 
      article.title.toLowerCase().includes(query.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(query.toLowerCase()) ||
      article.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()));
    
    const matchesCategory = !selectedCategory || article.category === selectedCategory;
    const matchesDifficulty = !selectedDifficulty || article.difficulty === selectedDifficulty;
    const matchesLanguage = !selectedLanguage || article.language === selectedLanguage;

    return matchesQuery && matchesCategory && matchesDifficulty && matchesLanguage;
  });

  const clearFilters = () => {
    setSelectedCategory('');
    setSelectedDifficulty('');
    setSelectedLanguage('');
  };

  const hasActiveFilters = selectedCategory || selectedDifficulty || selectedLanguage;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <section className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-3 mb-6">
              <Search className="h-10 w-10" />
              <h1 className="text-4xl md:text-5xl font-bold">搜索知识</h1>
            </div>
            
            <div className="max-w-3xl">
              <div className="relative">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="搜索文章标题、内容或标签..."
                  className="w-full px-6 py-4 rounded-lg text-gray-900 text-lg focus:outline-none focus:ring-4 focus:ring-purple-300"
                />
                <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 h-6 w-6 text-gray-400" />
              </div>
            </div>

            <div className="flex items-center space-x-4 mt-6 text-indigo-100">
              <span>共找到</span>
              <span className="text-2xl font-bold">{filteredArticles.length}</span>
              <span>篇文章</span>
            </div>
          </div>
        </section>

        <section className="py-8 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-4">
              <Filter className="h-5 w-5 text-gray-600" />
              
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">所有分类</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>

              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">所有难度</option>
                <option value="beginner">初级</option>
                <option value="intermediate">中级</option>
                <option value="advanced">高级</option>
              </select>

              <select
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
                className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">所有语言</option>
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="javascript">JavaScript</option>
              </select>

              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="px-4 py-2 rounded-lg bg-red-100 text-red-700 hover:bg-red-200 transition-colors flex items-center"
                >
                  <X className="h-4 w-4 mr-1" />
                  清除筛选
                </button>
              )}
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {filteredArticles.length === 0 ? (
              <div className="text-center py-16">
                <Search className="h-16 w-16 mx-auto text-gray-300 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">未找到相关文章</h3>
                <p className="text-gray-600">尝试调整搜索关键词或筛选条件</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredArticles.map((article) => {
                  const category = categories.find(cat => cat.id === article.category);
                  return (
                    <div
                      key={article.id}
                      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gray-100"
                    >
                      <div className="flex items-center space-x-2 mb-3">
                        <span className="text-xs font-medium bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full">
                          {category?.name}
                        </span>
                        {article.difficulty && (
                          <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                            article.difficulty === 'beginner' ? 'bg-green-100 text-green-700' :
                            article.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {article.difficulty === 'beginner' ? '初级' :
                             article.difficulty === 'intermediate' ? '中级' : '高级'}
                          </span>
                        )}
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{article.title}</h3>
                      <p className="text-gray-600 mb-4">{article.excerpt}</p>
                      
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {article.readingTime} 分钟
                          </span>
                          <span className="flex items-center">
                            <Eye className="h-4 w-4 mr-1" />
                            {article.views}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {article.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <Link
                          href={`/articles/${article.slug}`}
                          className="text-indigo-600 hover:text-indigo-700 font-medium flex items-center"
                        >
                          阅读全文
                          <ArrowRight className="h-4 w-4 ml-1" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">热门搜索</h2>
            
            <div className="flex flex-wrap justify-center gap-3">
              {['Python', 'Java', '算法', '微服务', 'Claude Code', '提示词工程', '行测', '申论'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="px-4 py-2 rounded-full bg-white text-gray-700 hover:bg-indigo-100 hover:text-indigo-700 transition-colors border border-gray-200"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}