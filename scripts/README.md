# 数据库管理脚本

本目录包含用于管理开发数据库的 PowerShell 脚本。

## 📜 可用脚本

### 1. 清空数据库 (`clear-db.ps1`)
快速清空用户和简历数据，用于重新开始测试。

**清空内容：**
- ✓ 用户表 (users)
- ✓ 简历表 (resumes)
- ✓ 考试结果表 (exam_results)

**保留内容：**
- ✓ 表结构
- ✓ 数据库配置
- ✓ 其他系统数据

**使用方法：**
```bash
npm run db:clear
```

或直接运行：
```powershell
powershell -ExecutionPolicy Bypass -File ./scripts/clear-db.ps1
```

---

### 2. 完全重置 (`reset-db.ps1`)
完全清空所有表的数据，用于彻底重新开始。

**清空内容：**
- ✓ 所有表中的数据
- ✓ 包括用户、简历、申请、考试、职位等所有数据

**保留内容：**
- ✓ 表结构
- ✓ 数据库配置

**使用方法：**
```bash
npm run db:reset
```

或直接运行：
```powershell
powershell -ExecutionPolicy Bypass -File ./scripts/reset-db.ps1
```

⚠️ **注意：** 此操作需要二次确认，会删除所有数据！

---

### 3. 查看状态 (`db-status.ps1`)
查看数据库当前状态和各表数据量。

**显示信息：**
- ✓ Docker 容器运行状态
- ✓ 各表数据统计
- ✓ 用户角色分布

**使用方法：**
```bash
npm run db:status
```

或直接运行：
```powershell
powershell -ExecutionPolicy Bypass -File ./scripts/db-status.ps1
```

---

## 🎯 使用场景

### 场景1：快速重新开始测试
```bash
# 清空现有用户，重新注册测试
npm run db:clear
npm run dev
```

### 场景2：查看当前数据情况
```bash
# 查看数据库状态
npm run db:status
```

### 场景3：彻底重置（开发环境）
```bash
# 完全清空所有数据
npm run db:reset
npm run dev
```

---

## ⚙️ 前提条件

运行这些脚本前，请确保：

1. **Docker Desktop 正在运行**
2. **postgres-recruitment 容器正在运行**
   ```bash
   docker ps | findstr postgres-recruitment
   ```

3. **有正确的权限执行 PowerShell 脚本**
   ```powershell
   # 如果遇到权限问题，在 PowerShell 中运行：
   Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
   ```

---

## 🔒 安全提示

- ✅ 这些脚本**仅用于开发环境**
- ❌ **切勿在生产环境运行**
- ⚠️ 清空操作**不可恢复**
- ✓ 重要操作会要求确认

---

## 🛠️ 故障排除

### 问题1：Docker 容器未运行
```bash
# 启动 PostgreSQL 容器
docker start postgres-recruitment
```

### 问题2：脚本执行权限错误
```powershell
# 临时绕过执行策略
powershell -ExecutionPolicy Bypass -File ./scripts/clear-db.ps1
```

### 问题3：容器名称不匹配
检查您的容器名称：
```bash
docker ps
```

如果名称不是 `postgres-recruitment`，请修改脚本中的容器名称。

---

## 📝 修改脚本

所有脚本都是纯文本 PowerShell 脚本，可以根据需要自由修改：

- 修改容器名称
- 添加更多表的清理
- 调整输出格式
- 添加备份功能

---

## 🤝 贡献

如果您有更好的脚本改进建议，欢迎提出！
