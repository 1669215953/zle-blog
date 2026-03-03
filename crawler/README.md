# 知识爬虫系统

这是一个用于获取各分类知识内容的网络爬虫系统。

## 功能

- 爬取编程知识文章（Python、Java、算法、蓝桥杯）
- 爬取AI工具使用文章（Claude Code、Trae、提示词工程）
- 爬取架构设计文章（架构原则、案例分析、性能优化）
- 爬取考公考编文章（行测、申论、真题解析）

## 安装依赖

```bash
pip install -r requirements.txt
```

## 使用方法

### 基本使用

```python
from knowledge_crawler import KnowledgeCrawler

# 创建爬虫实例
crawler = KnowledgeCrawler()

# 爬取所有分类的文章
articles = crawler.crawl_all()

# 保存到JSON文件
crawler.save_to_json('articles.json')
```

### 爬取特定分类

```python
# 只爬取编程知识
programming_articles = crawler.crawl_programming_articles()

# 只爬取AI工具
ai_tools_articles = crawler.crawl_ai_tools_articles()

# 只爬取架构设计
architecture_articles = crawler.crawl_architecture_articles()

# 只爬取考公考编
exam_articles = crawler.crawl_exam_articles()
```

## 配置

### 修改爬取目标

在 `knowledge_crawler.py` 中修改各个方法的 `urls` 列表，添加或删除需要爬取的URL。

### 自定义解析逻辑

修改 `parse_article` 方法，根据目标网站的结构调整解析逻辑。

## 输出格式

爬取的文章将以JSON格式保存，每篇文章包含以下字段：

```json
{
  "title": "文章标题",
  "content": "文章内容",
  "excerpt": "文章摘要",
  "url": "文章URL",
  "category": "文章分类",
  "tags": ["标签1", "标签2"],
  "date": "2026-03-03"
}
```

## 注意事项

1. 请遵守目标网站的robots.txt规则
2. 合理设置爬取间隔，避免对目标网站造成压力
3. 根据实际需求调整User-Agent和其他请求头
4. 建议先在测试环境中运行，确认无误后再正式使用

## 扩展功能

### 添加代理支持

```python
self.session.proxies = {
    'http': 'http://proxy.example.com:8080',
    'https': 'https://proxy.example.com:8080',
}
```

### 添加重试机制

```python
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

retry_strategy = Retry(
    total=3,
    backoff_factor=1,
    status_forcelist=[429, 500, 502, 503, 504],
)
adapter = HTTPAdapter(max_retries=retry_strategy)
self.session.mount("http://", adapter)
self.session.mount("https://", adapter)
```

### 添加日志记录

```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    filename='crawler.log'
)
```

## 许可证

MIT License