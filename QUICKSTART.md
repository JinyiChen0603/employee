# 🚀 快速启动指南

5 分钟内运行起来！

## 第一步：安装依赖

```bash
npm install
```

## 第二步：配置环境变量

```bash
# 复制环境变量模板
copy .env.example .env

# 编辑 .env 文件
notepad .env
```

**最小配置**（其他保持默认）：

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/employee_recruitment?schema=public"
NEXTAUTH_SECRET="your-secret-here"
```

生成密钥：

```bash
# PowerShell
[Convert]::ToBase64String([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
```

## 第三步：启动 PostgreSQL

### 方法 1: 使用 Docker（推荐）

```bash
docker run --name postgres-recruitment -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres:14
```

### 方法 2: 本地安装

下载并安装 [PostgreSQL](https://www.postgresql.org/download/windows/)

## 第四步：初始化数据库

```bash
# 生成 Prisma Client
npm run db:generate

# 推送数据库表结构
npm run db:push
```

## 第五步：启动开发服务器

```bash
npm run dev
```

访问：http://localhost:3000

## 🎉 开始使用

### 注册测试账号

1. **企业账号**
   - 访问：http://localhost:3000/register?role=company
   - 手机号：13800000001
   - 密码：123456
   - 企业名称：测试企业

2. **求职者账号**
   - 访问：http://localhost:3000/register?role=candidate
   - 手机号：13800000002
   - 密码：123456

3. **代理账号**
   - 访问：http://localhost:3000/register?role=agent
   - 手机号：13800000003
   - 密码：123456
   - 代理公司：测试代理

### 测试流程

1. **企业用户登录** → 发布职位
2. **求职者登录** → 投递职位
3. **企业用户** → 查看申请、更新状态
4. **代理用户登录** → 审核材料

## 🛠️ 常用命令

```bash
# 开发
npm run dev          # 启动开发服务器

# 数据库
npm run db:studio    # 打开数据库可视化工具
npm run db:push      # 更新数据库结构
npm run db:generate  # 重新生成 Prisma Client

# 构建
npm run build        # 构建生产版本
npm run start        # 启动生产服务器
```

## ⚠️ 常见问题

### 问题 1: 数据库连接失败

```
Error: P1001: Can't reach database server
```

**解决**：
- 确认 PostgreSQL 正在运行
- 检查 DATABASE_URL 配置是否正确
- 确认端口 5432 没有被占用

### 问题 2: Prisma Client 未生成

```
Error: Cannot find module '@prisma/client'
```

**解决**：

```bash
npm run db:generate
```

### 问题 3: NextAuth 错误

```
[next-auth][error][NO_SECRET]
```

**解决**：
- 确保 `.env` 文件中设置了 `NEXTAUTH_SECRET`

## 📖 下一步

- 阅读 [README.md](./README.md) 了解详细功能
- 查看 [DEPLOYMENT.md](./DEPLOYMENT.md) 学习部署
- 浏览 `/src` 目录了解代码结构

## 🎯 核心功能路径

- 首页：http://localhost:3000
- 企业端：http://localhost:3000/company/dashboard
- 求职端：http://localhost:3000/candidate/dashboard
- 代理端：http://localhost:3000/agent/dashboard

祝使用愉快！ 🎊
