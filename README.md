# 招聘代理系统 MVP

一个现代化的招聘代理管理平台，支持企业招聘、求职申请、代理协同、入职材料管理等功能。

## 📋 功能特性

### 三端架构

- **企业端**：职位发布、候选人管理、测评管理、入职材料追踪
- **求职端**：简历管理、职位搜索、在线投递、测评答题、材料上传
- **代理端**：多客户管理、材料审核、任务队列、合规流程

### 核心功能

- ✅ 用户认证（三角色：企业/求职者/代理）
- ✅ 职位发布与管理
- ✅ 候选人投递与状态流转
- ✅ 在线测评系统
- ✅ 入职材料管理与审核
- ✅ 权限隔离与审计日志

## 🛠️ 技术栈

- **前端框架**：Next.js 14 (App Router)
- **样式方案**：Tailwind CSS + shadcn/ui
- **认证系统**：NextAuth.js
- **数据库**：PostgreSQL + Prisma ORM
- **语言**：TypeScript

## 📦 快速开始

### 1. 环境要求

- Node.js 18+
- PostgreSQL 14+
- npm 或 yarn

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

复制 `.env.example` 为 `.env`，并填写以下配置：

```env
# 数据库连接
DATABASE_URL="postgresql://user:password@localhost:5432/employee_recruitment?schema=public"

# NextAuth 配置
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
```

生成 NEXTAUTH_SECRET：

```bash
openssl rand -base64 32
```

### 4. 初始化数据库

```bash
# 生成 Prisma Client
npm run db:generate

# 推送数据库 schema
npm run db:push
```

### 5. 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)

## 📁 项目结构

```
d:\employee/
├── prisma/
│   └── schema.prisma          # 数据库模型定义
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── (auth)/           # 认证相关页面
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── company/          # 企业端页面
│   │   ├── candidate/        # 求职端页面
│   │   ├── agent/            # 代理端页面
│   │   ├── api/              # API 路由
│   │   └── page.tsx          # 首页
│   ├── components/
│   │   ├── layout/           # 布局组件
│   │   └── ui/               # UI 组件库
│   ├── lib/
│   │   ├── prisma.ts         # Prisma 客户端
│   │   └── utils.ts          # 工具函数
│   └── types/                # TypeScript 类型定义
├── package.json
└── README.md
```

## 🎯 使用指南

### 注册账号

1. 访问首页，点击"注册"
2. 选择用户类型：
   - **企业用户**：可以发布职位、管理候选人
   - **求职者**：可以浏览职位、投递简历
   - **代理用户**：可以审核材料、管理任务
3. 填写注册信息并提交

### 企业端操作流程

1. 登录企业账号
2. 发布职位（职位管理 → 发布职位）
3. 配置流程（是否需要笔试、代理协助等）
4. 查看投递申请（候选人管理）
5. 审核候选人，推进状态
6. 查看入职材料进度

### 求职者操作流程

1. 登录求职账号
2. 完善简历信息（简历管理）
3. 浏览职位（职位搜索）
4. 投递感兴趣的职位
5. 查看申请进度（我的申请）
6. 完成在线测评（如需要）
7. 上传入职材料（接受 Offer 后）

### 代理端操作流程

1. 登录代理账号
2. 查看任务队列（待审核材料）
3. 审核候选人提交的材料
4. 通过/驳回/要求补件
5. 管理多个客户项目
6. 查看审核历史记录

## 🗄️ 数据模型

### 核心表结构

- **User**: 用户表（三角色共用）
- **Job**: 职位表
- **Application**: 投递/应聘记录
- **Resume**: 简历表
- **Exam**: 试卷/题库
- **ExamResult**: 考试结果
- **OnboardingDoc**: 入职材料
- **StatusHistory**: 状态历史记录
- **AuditLog**: 审计日志

### 状态流转

```
PENDING → SCREENING → EXAM_SCHEDULED → EXAM_COMPLETED
  → INTERVIEW_SCHEDULED → INTERVIEW_COMPLETED
  → OFFER_SENT → OFFER_ACCEPTED
  → ONBOARDING → ONBOARDED
```

## 🔐 权限说明

- **企业用户**：只能看到自己发布的职位和相关候选人
- **求职者**：只能看到自己的简历和申请记录
- **代理用户**：可以看到分配给自己的候选人和材料

## 📊 API 端点

### 认证

- `POST /api/auth/register` - 用户注册
- `POST /api/auth/[...nextauth]` - 登录/登出

### 职位

- `GET /api/jobs` - 获取职位列表
- `POST /api/jobs` - 创建职位（企业）

### 申请

- `GET /api/applications` - 获取申请列表
- `POST /api/applications` - 创建申请（求职者投递）
- `PATCH /api/applications/[id]/status` - 更新申请状态

## 🚀 部署

### Vercel 部署

1. 推送代码到 GitHub
2. 在 Vercel 导入项目
3. 配置环境变量
4. 部署

### Docker 部署

```bash
# TODO: 添加 Dockerfile
```

## 🔧 开发命令

```bash
# 开发
npm run dev

# 构建
npm run build

# 启动生产服务器
npm run start

# 数据库操作
npm run db:generate    # 生成 Prisma Client
npm run db:push        # 推送 schema 到数据库
npm run db:studio      # 打开 Prisma Studio

# 代码检查
npm run lint
```

## 📝 TODO（未来版本）

- [ ] 文件上传功能（OSS 集成）
- [ ] AI 简历解析（GPT API）
- [ ] OCR 身份证识别
- [ ] 电子签约集成（e签宝/法大大）
- [ ] 邮件/短信通知
- [ ] 数据统计看板
- [ ] 移动端适配
- [ ] 视频面试集成
- [ ] 支付结算模块

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可

MIT License

## 📧 联系方式

如有问题，请通过以下方式联系：

- Email: [your-email@example.com]
- GitHub Issues: [项目地址]

---

**注意**：本项目为 MVP 版本，部分功能使用模拟数据。生产环境部署前请完善：

1. 文件上传功能
2. 邮件通知
3. 数据备份
4. 安全加固
5. 性能优化
