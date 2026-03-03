import requests
from bs4 import BeautifulSoup
import json
import time
from typing import List, Dict
from datetime import datetime
import os

class KnowledgeCrawler:
    def __init__(self):
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        })
        self.articles = []

    def fetch_page(self, url: str) -> str:
        try:
            response = self.session.get(url, timeout=10)
            response.raise_for_status()
            return response.text
        except Exception as e:
            print(f"Error fetching {url}: {e}")
            return ""

    def parse_article(self, html: str, url: str) -> Dict:
        soup = BeautifulSoup(html, 'html.parser')
        
        article = {
            'title': '',
            'content': '',
            'excerpt': '',
            'url': url,
            'category': '',
            'tags': [],
            'date': datetime.now().strftime('%Y-%m-%d'),
        }

        title = soup.find('h1')
        if title:
            article['title'] = title.get_text(strip=True)

        content = soup.find('div', class_='article-content') or soup.find('article')
        if content:
            article['content'] = content.get_text(strip=True)
            article['excerpt'] = content.get_text(strip=True)[:200] + '...'

        return article

    def crawl_programming_articles(self) -> List[Dict]:
        urls = [
            'https://www.example.com/python-tutorial',
            'https://www.example.com/java-basics',
            'https://www.example.com/sorting-algorithms',
            'https://www.example.com/lanqiao-cup-solutions',
        ]
        
        articles = []
        for url in urls:
            html = self.fetch_page(url)
            if html:
                article = self.parse_article(html, url)
                article['category'] = 'programming'
                articles.append(article)
            time.sleep(1)
        
        return articles

    def crawl_ai_tools_articles(self) -> List[Dict]:
        urls = [
            'https://www.example.com/claude-code-guide',
            'https://www.example.com/trae-installation',
            'https://www.example.com/prompt-engineering-tips',
        ]
        
        articles = []
        for url in urls:
            html = self.fetch_page(url)
            if html:
                article = self.parse_article(html, url)
                article['category'] = 'ai-tools'
                articles.append(article)
            time.sleep(1)
        
        return articles

    def crawl_architecture_articles(self) -> List[Dict]:
        urls = [
            'https://www.example.com/microservices-architecture',
            'https://www.example.com/high-concurrency-design',
            'https://www.example.com/system-security',
        ]
        
        articles = []
        for url in urls:
            html = self.fetch_page(url)
            if html:
                article = self.parse_article(html, url)
                article['category'] = 'architecture'
                articles.append(article)
            time.sleep(1)
        
        return articles

    def crawl_exam_articles(self) -> List[Dict]:
        urls = [
            'https://www.example.com/xingce-tips',
            'https://www.example.com/shenlun-writing',
            'https://www.example.com/past-papers-analysis',
        ]
        
        articles = []
        for url in urls:
            html = self.fetch_page(url)
            if html:
                article = self.parse_article(html, url)
                article['category'] = 'exam'
                articles.append(article)
            time.sleep(1)
        
        return articles

    def crawl_all(self) -> List[Dict]:
        print("开始爬取编程知识...")
        programming_articles = self.crawl_programming_articles()
        self.articles.extend(programming_articles)

        print("开始爬取AI工具...")
        ai_tools_articles = self.crawl_ai_tools_articles()
        self.articles.extend(ai_tools_articles)

        print("开始爬取架构设计...")
        architecture_articles = self.crawl_architecture_articles()
        self.articles.extend(architecture_articles)

        print("开始爬取考公考编...")
        exam_articles = self.crawl_exam_articles()
        self.articles.extend(exam_articles)

        return self.articles

    def save_to_json(self, filename: str = 'crawled_articles.json'):
        with open(filename, 'w', encoding='utf-8') as f:
            json.dump(self.articles, f, ensure_ascii=False, indent=2)
        print(f"已保存 {len(self.articles)} 篇文章到 {filename}")

if __name__ == '__main__':
    crawler = KnowledgeCrawler()
    articles = crawler.crawl_all()
    crawler.save_to_json()