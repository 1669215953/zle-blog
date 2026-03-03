# zle的个人技术空间

一个功能完整的个人技术博客网站，涵盖编程知识、AI工具、架构设计和考公考编等多个领域。

## 项目特点

- 📚 **丰富的知识内容**：涵盖传统编程、AI工具、架构设计、考公考编四大领域
- 🎨 **精美的视觉设计**：清晰简洁的界面，良好的视觉体验
- 🔍 **强大的搜索功能**：支持全文搜索和多维度筛选
- 📱 **响应式布局**：完美适配各种设备
- 🚀 **高性能**：基于Next.js构建，快速加载
- 🕷️ **网络爬虫**：自动获取和更新知识内容

## 技术栈

- **前端框架**：Next.js 15 (App Router)
- **UI框架**：React 19
- **样式方案**：Tailwind CSS
- **类型系统**：TypeScript
- **图标库**：Lucide React
- **爬虫技术**：Python (requests, BeautifulSoup4)

## 项目结构

```
zle_blog/
├── app/                    # Next.js App Router页面
│   ├── programming/        # 编程知识页面
│   │   ├── python/        # Python教程
│   │   ├── java/          # Java教程
│   │   ├── algorithms/     # 算法讲解
│   │   └── lanqiao-cup/   # 蓝桥杯
│   ├── ai-tools/          # AI工具页面
│   │   ├── claude-code/   # Claude Code
│   │   ├── trae/          # Trae
│   │   └── prompt-engineering/ # 提示词工程
│   ├── architecture/      # 架构设计页面
│   │   ├── principles/    # 架构原则
│   │   ├── case-studies/  # 案例分析
│   │   ├── performance/   # 性能优化
│   │   └── security/      # 安全考量
│   ├── exam/              # 考公考编页面
│   │   ├── xingce/        # 行测
│   │   ├── shenlun/       # 申论
│   │   └── past-papers/   # 真题解析
│   ├── search/            # 搜索页面
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 首页
│   └── globals.css        # 全局样式
├── components/            # React组件
│   ├── Navbar.tsx         # 导航栏
│   ├── Footer.tsx         # 页脚
│   ├── CodeBlock.tsx      # 代码块组件
│   ├── Card.tsx           # 卡片组件
│   └── Badge.tsx          # 徽章组件
├── data/                  # 数据文件
│   └── articles.ts        # 文章数据
├── types/                 # TypeScript类型定义
│   └── index.ts
├── lib/                   # 工具函数
│   └── utils.ts
├── crawler/               # 网络爬虫
│   ├── knowledge_crawler.py
│   ├── requirements.txt
│   └── README.md
└── public/                # 静态资源
```

## 快速开始

### 本地运行

#### 安装依赖

```bash
npm install
```

#### 运行开发服务器

```bash
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看结果。

### 部署到公网（让其他电脑访问）

为了让不连接同一WiFi的电脑也能访问您的网站，您需要将网站部署到公网。推荐使用以下方式：

#### 方式一：Vercel部署（推荐，完全免费）

1. 将代码推送到GitHub
2. 访问 [vercel.com](https://vercel.com) 并登录
3. 点击"Add New Project"，导入GitHub仓库
4. 点击"Deploy"，等待1-2分钟
5. 部署完成后，您会获得一个公网地址，如：`https://your-project-name.vercel.app`

详细步骤请参考 [部署指南](DEPLOYMENT.md)

#### 方式二：Netlify部署（完全免费）

1. 将代码推送到GitHub
2. 访问 [netlify.com](https://netlify.com) 并登录
3. 导入GitHub仓库
4. 配置构建命令：`npm run build`
5. 发布目录：`.next`
6. 点击"Deploy site"

#### 方式三：ngrok内网穿透（临时测试）

```bash
# 1. 启动本地服务器
npm run dev

# 2. 在新终端启动ngrok
ngrok http 3000
```

ngrok会提供一个临时的公网地址，可以分享给其他人访问。

### 构建生产版本

```bash
npm run build
npm start
```

## 功能模块

### 1. 传统语言编程知识

- **Python基础**：变量、数据类型、控制流、函数、面向对象编程
- **Java基础**：语法基础、面向对象、集合框架、多线程
- **算法讲解**：排序、搜索、动态规划、图算法
- **蓝桥杯**：历年真题、解题技巧、复杂度分析

### 2. AI代码生成工具

- **Claude Code**：安装配置、基础使用、高级技巧
- **Trae**：安装配置、基础使用、高级技巧
- **提示词工程**：提示词结构、优化策略、最佳实践

### 3. 架构工程师设计

- **架构原则**：SOLID原则、设计模式、架构模式
- **案例分析**：系统设计案例、架构决策
- **性能优化**：缓存策略、数据库优化、异步处理
- **安全考量**：身份认证、数据加密、访问控制

### 4. 考公考编学习

- **行测**：言语理解、数量关系、判断推理、资料分析
- **申论**：写作技巧、热点分析、范文示例
- **真题解析**：历年真题、高频考点、模拟测试

## 网络爬虫

项目包含一个Python网络爬虫系统，用于自动获取和更新知识内容。

### 安装爬虫依赖

```bash
cd crawler
pip install -r requirements.txt
```

### 运行爬虫

```bash
python knowledge_crawler.py
```

爬虫会将获取的文章保存为JSON格式，可以轻松集成到网站中。

详细使用说明请参考 [crawler/README.md](crawler/README.md)

## 自定义配置

### 修改配色方案

在 `tailwind.config.ts` 中修改颜色配置：

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        // 自定义主色调
      },
      secondary: {
        // 自定义辅助色
      },
    },
  },
}
```

### 添加新文章

在 `data/articles.ts` 中添加新的文章数据：

```typescript
export const articles: Article[] = [
  {
    id: 'unique-id',
    title: '文章标题',
    slug: 'article-slug',
    content: '文章内容',
    excerpt: '文章摘要',
    category: 'programming',
    // ... 其他字段
  },
];
```

### 添加新页面

1. 在 `app/` 目录下创建新的页面文件
2. 使用现有的组件和样式保持一致性
3. 更新导航栏和页脚链接

## 部署

### Vercel部署

1. 将代码推送到GitHub
2. 在Vercel中导入项目
3. 自动部署完成

### 其他平台

项目可以部署到任何支持Next.js的平台，如：
- Netlify
- AWS Amplify
- Railway
- 自建服务器

## 贡献

欢迎提交Issue和Pull Request来改进这个项目。

## 许可证

MIT License

## 联系方式

如有问题或建议，请通过以下方式联系：

- GitHub Issues
- Email: your-email@example.com

---

**zle的个人技术空间** - 持续学习，持续分享