# 部署指南

本文档介绍如何将招聘代理系统部署到生产环境。

## 🌐 部署选项

### 选项 1: Vercel（推荐）

Vercel 是 Next.js 的官方托管平台，部署最简单。

#### 步骤

1. **准备数据库**

   - 推荐使用 [Supabase](https://supabase.com/)（免费 PostgreSQL）
   - 或者 [Railway](https://railway.app/)
   - 获取数据库连接字符串

2. **推送代码到 GitHub**

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/employee-recruitment.git
   git push -u origin main
   ```

3. **在 Vercel 部署**

   - 访问 [vercel.com](https://vercel.com)
   - 点击 "Import Project"
   - 选择你的 GitHub 仓库
   - 配置环境变量（见下方）
   - 点击 "Deploy"

4. **配置环境变量**

   在 Vercel 项目设置中添加：

   ```
   DATABASE_URL=postgresql://...
   NEXTAUTH_URL=https://your-domain.vercel.app
   NEXTAUTH_SECRET=生成的密钥
   ```

5. **初始化数据库**

   部署后，在本地运行：

   ```bash
   # 设置生产环境数据库 URL
   export DATABASE_URL="your-production-database-url"
   
   # 推送 schema
   npx prisma db push
   ```

---

### 选项 2: 自托管（VPS/云服务器）

适合需要更多控制权的场景。

#### 前置要求

- Ubuntu 20.04+ 服务器
- Node.js 18+
- PostgreSQL 14+
- Nginx
- PM2（进程管理）

#### 步骤

1. **安装依赖**

   ```bash
   # 更新系统
   sudo apt update && sudo apt upgrade -y
   
   # 安装 Node.js 18
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt install -y nodejs
   
   # 安装 PostgreSQL
   sudo apt install -y postgresql postgresql-contrib
   
   # 安装 Nginx
   sudo apt install -y nginx
   
   # 安装 PM2
   sudo npm install -g pm2
   ```

2. **配置 PostgreSQL**

   ```bash
   # 切换到 postgres 用户
   sudo -u postgres psql
   
   # 创建数据库和用户
   CREATE DATABASE employee_recruitment;
   CREATE USER recruitment_user WITH ENCRYPTED PASSWORD 'your_password';
   GRANT ALL PRIVILEGES ON DATABASE employee_recruitment TO recruitment_user;
   \q
   ```

3. **克隆项目**

   ```bash
   cd /var/www
   git clone https://github.com/yourusername/employee-recruitment.git
   cd employee-recruitment
   ```

4. **配置环境变量**

   ```bash
   cp .env.example .env
   nano .env
   ```

   填写：

   ```env
   DATABASE_URL="postgresql://recruitment_user:your_password@localhost:5432/employee_recruitment?schema=public"
   NEXTAUTH_URL="https://yourdomain.com"
   NEXTAUTH_SECRET="生成的密钥"
   NODE_ENV="production"
   ```

5. **安装依赖并构建**

   ```bash
   npm install
   npm run db:generate
   npm run db:push
   npm run build
   ```

6. **使用 PM2 启动**

   ```bash
   pm2 start npm --name "recruitment" -- start
   pm2 save
   pm2 startup
   ```

7. **配置 Nginx**

   创建配置文件：

   ```bash
   sudo nano /etc/nginx/sites-available/recruitment
   ```

   添加内容：

   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
   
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
   sudo ln -s /etc/nginx/sites-available/recruitment /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

8. **配置 SSL（Let's Encrypt）**

   ```bash
   sudo apt install -y certbot python3-certbot-nginx
   sudo certbot --nginx -d yourdomain.com
   ```

---

## 🔒 生产环境检查清单

在部署到生产环境前，请确保：

### 安全

- [ ] 生成强随机的 `NEXTAUTH_SECRET`
- [ ] 数据库使用强密码
- [ ] 启用 HTTPS
- [ ] 配置 CORS 策略
- [ ] 设置环境变量 `NODE_ENV=production`
- [ ] 限制数据库访问（只允许应用服务器连接）

### 性能

- [ ] 启用 Next.js 生产模式（`npm run build`）
- [ ] 配置 CDN（如 Cloudflare）
- [ ] 启用数据库连接池
- [ ] 配置缓存策略

### 监控

- [ ] 设置错误日志（如 Sentry）
- [ ] 配置应用监控（如 PM2 监控）
- [ ] 设置数据库备份
- [ ] 配置健康检查端点

### 功能

- [ ] 测试所有三端登录
- [ ] 测试职位发布流程
- [ ] 测试申请投递流程
- [ ] 测试材料审核流程
- [ ] 测试邮件通知（如已配置）

---

## 🗄️ 数据库迁移

### 从开发环境迁移到生产环境

```bash
# 1. 导出开发环境数据（可选）
pg_dump -U user -d employee_recruitment > backup.sql

# 2. 设置生产环境数据库 URL
export DATABASE_URL="postgresql://prod_user:password@prod_host:5432/prod_db"

# 3. 推送 schema
npx prisma db push

# 4. 导入数据（如需要）
psql -U prod_user -d prod_db < backup.sql
```

---

## 📊 性能优化建议

### 1. 数据库

- 添加索引：

  ```sql
  CREATE INDEX idx_job_company ON "jobs"("companyId");
  CREATE INDEX idx_application_job ON "applications"("jobId");
  CREATE INDEX idx_application_candidate ON "applications"("candidateId");
  CREATE INDEX idx_application_status ON "applications"("status");
  ```

- 配置连接池（在 `schema.prisma`）：

  ```prisma
  datasource db {
    provider = "postgresql"
    url      = env("DATABASE_URL")
    directUrl = env("DIRECT_URL")
  }
  ```

### 2. Next.js

- 启用图片优化
- 使用静态生成（SSG）适合的页面
- 配置 `revalidate` 缓存策略

### 3. CDN

- 使用 Cloudflare 或 Vercel Edge Network
- 缓存静态资源
- 启用 Brotli 压缩

---

## 🔄 持续部署（CI/CD）

### GitHub Actions 示例

创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm test
      
      - name: Build
        run: npm run build
        env:
          DATABASE_URL: ${{ secrets.DATABASE_URL }}
          NEXTAUTH_SECRET: ${{ secrets.NEXTAUTH_SECRET }}
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

---

## 🆘 故障排除

### 常见问题

1. **数据库连接失败**

   - 检查 `DATABASE_URL` 格式
   - 确认数据库服务运行中
   - 检查防火墙规则

2. **NextAuth 错误**

   - 确保 `NEXTAUTH_URL` 正确
   - 检查 `NEXTAUTH_SECRET` 已设置
   - 查看浏览器控制台错误

3. **页面 404**

   - 检查 `npm run build` 是否成功
   - 确认 Next.js 服务器运行中
   - 检查 Nginx 配置

4. **Prisma Client 错误**

   - 运行 `npx prisma generate`
   - 检查 `schema.prisma` 语法
   - 确认数据库 schema 已推送

---

## 📞 获取帮助

- 查看 Next.js 文档：https://nextjs.org/docs
- Prisma 文档：https://www.prisma.io/docs
- NextAuth 文档：https://next-auth.js.org

如有问题，请在 GitHub 仓库提交 Issue。
