# 网站部署指南

本指南将帮助您将"zle的个人技术空间"部署到公网，使任何地方的电脑都可以访问。

## 方式一：Vercel部署（推荐）

Vercel是Next.js的官方推荐平台，提供免费额度，部署简单快速。

### 步骤1：准备GitHub仓库

1. 在GitHub上创建一个新仓库
2. 将本地代码推送到GitHub：

```bash
# 初始化Git仓库
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit"

# 添加远程仓库
git remote add origin https://github.com/your-username/zle-blog.git

# 推送到GitHub
git push -u origin main
```

### 步骤2：在Vercel部署

1. 访问 [vercel.com](https://vercel.com)
2. 使用GitHub账号登录
3. 点击"Add New Project"
4. 选择刚才创建的GitHub仓库
5. 配置项目设置：
   - Framework Preset: Next.js
   - Root Directory: `./` (保持默认)
   - Build Command: `npm run build` (自动检测)
   - Output Directory: `.next` (自动检测)
6. 点击"Deploy"
7. 等待部署完成（通常1-2分钟）

### 步骤3：获取访问地址

部署完成后，Vercel会提供一个类似这样的地址：
```
https://your-project-name.vercel.app
```

您可以在Vercel控制台的Domains设置中配置自定义域名。

### 优势

- ✅ 完全免费（个人项目）
- ✅ 自动HTTPS
- ✅ 全球CDN加速
- ✅ 自动部署（git push后自动更新）
- ✅ 自定义域名支持

## 方式二：Netlify部署

Netlify是另一个优秀的免费托管平台。

### 步骤1：准备GitHub仓库

同Vercel方式一，先创建GitHub仓库并推送代码。

### 步骤2：在Netlify部署

1. 访问 [netlify.com](https://netlify.com)
2. 使用GitHub账号登录
3. 点击"Add new site" → "Import an existing project"
4. 选择GitHub仓库
5. 配置构建设置：
   - Build command: `npm run build`
   - Publish directory: `.next`
6. 点击"Deploy site"

### 步骤3：获取访问地址

Netlify会提供一个类似这样的地址：
```
https://your-site-name.netlify.app
```

## 方式三：ngrok内网穿透（临时测试）

如果您想快速在本地测试，可以使用ngrok。

### 步骤1：安装ngrok

访问 [ngrok.com](https://ngrok.com) 下载并安装ngrok。

### 步骤2：启动本地服务器

```bash
cd d:\trae_project\zle_blog
npm install
npm run dev
```

### 步骤3：启动ngrok

在新的终端窗口中运行：

```bash
ngrok http 3000
```

### 步骤4：获取公网地址

ngrok会显示一个公网地址，例如：
```
Forwarding: https://random-name.ngrok-free.app -> http://localhost:3000
```

将这个地址分享给其他电脑即可访问。

### 注意事项

- ⚠️ ngrok免费版每次重启地址会变化
- ⚠️ 适合临时测试，不适合长期使用
- ⚠️ 免费版有流量限制

## 方式四：自己的服务器

如果您有自己的服务器（VPS、云服务器等），可以手动部署。

### 步骤1：准备服务器环境

在服务器上安装Node.js：

```bash
# Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# CentOS/RHEL
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs
```

### 步骤2：上传代码

```bash
# 使用git克隆
git clone https://github.com/your-username/zle-blog.git
cd zle-blog

# 或使用scp上传
scp -r ./local/project user@server:/path/to/project
```

### 步骤3：安装依赖并构建

```bash
npm install
npm run build
```

### 步骤4：使用PM2启动

安装PM2（进程管理器）：

```bash
npm install -g pm2
```

启动应用：

```bash
pm2 start npm --name "zle-blog" -- start
pm2 save
pm2 startup
```

### 步骤5：配置Nginx反向代理

创建Nginx配置文件 `/etc/nginx/sites-available/zle-blog`：

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

启用配置：

```bash
sudo ln -s /etc/nginx/sites-available/zle-blog /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 步骤6：配置HTTPS（可选）

使用Let's Encrypt免费证书：

```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

## 推荐方案对比

| 方案 | 成本 | 难度 | 稳定性 | 适用场景 |
|------|------|------|--------|----------|
| Vercel | 免费 | 简单 | 高 | 个人项目、生产环境 |
| Netlify | 免费 | 简单 | 高 | 个人项目、生产环境 |
| ngrok | 免费 | 简单 | 低 | 临时测试、开发调试 |
| 自建服务器 | 付费 | 中等 | 高 | 企业项目、需要完全控制 |

## 常见问题

### Q1: Vercel部署失败怎么办？

A: 检查以下几点：
- 确保package.json中的scripts正确
- 检查是否有语法错误
- 查看Vercel的部署日志

### Q2: 如何配置自定义域名？

A: 
- Vercel: 在项目设置 → Domains 中添加
- Netlify: 在Site settings → Domain management 中添加
- 自建服务器: 在DNS提供商处配置A记录或CNAME

### Q3: 如何更新网站？

A:
- Vercel/Netlify: 推送新代码到GitHub，自动触发部署
- 自建服务器: `git pull && npm run build && pm2 restart zle-blog`

### Q4: 免费方案有限制吗？

A:
- Vercel: 100GB带宽/月，无限构建
- Netlify: 100GB带宽/月，300分钟构建/月
- 对于个人博客完全够用

## 安全建议

1. 不要在代码中暴露敏感信息（API密钥、密码等）
2. 使用环境变量存储配置
3. 定期更新依赖包
4. 启用HTTPS
5. 配置适当的CORS策略

## 下一步

选择适合您的部署方式，按照步骤操作即可让网站公网可访问。如有问题，请查看各平台的官方文档或提交Issue。