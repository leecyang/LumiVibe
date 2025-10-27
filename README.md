# 🌟 LumiVibe 光感日记

<div align="center">

**让 AI 成为你日常的温暖陪伴者**

*上传或拍摄今日自拍，获得从"穿搭协调度""妆容气质度""整体氛围感"三方面的打分与鼓励性点评，并与 AI 即时交流，收获正向情绪与自信提升。*

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?style=for-the-badge&logo=express&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)

</div>

---

## 📱 应用预览

<div align="center">

### 🏠 首页 - 温暖的开始
![首页预览](docs/home.png)

### 📸 拍照分析 - AI 智能评分
![拍照分析页](docs/camera.png)

### 📊 分析结果 - 三维度评分展示
<div style="display: flex; gap: 10px; justify-content: center;">
  <img src="docs/analysis1.png" alt="分析结果1" width="45%">
  <img src="docs/analysis2.png" alt="分析结果2" width="45%">
</div>

### 📈 历史记录 - 成长轨迹可视化
![历史记录页](docs/history.png)

### 🎯 评分详情 - 专业分析报告
![评分结果页](docs/result.png)

</div>

---

## ✨ 核心特性

<div align="center">

| 🎨 **三维度智能评分** | 💬 **AI 温暖陪伴** | 📊 **成长轨迹追踪** |
|:---:|:---:|:---:|
| 穿搭协调度<br>妆容气质度<br>整体氛围感 | 实时聊天互动<br>个性化建议<br>情感支持 | 历史数据分析<br>趋势图表<br>进步可视化 |

</div>

### 🌈 产品亮点

- **🤖 AI 驱动**: 基于 `qwen3-vl-flash` 模型的专业图像分析
- **💖 情感陪伴**: 温暖的点评与建议，提升日常自信
- **📱 移动优先**: 响应式设计，完美适配手机端体验
- **⚡ 实时交互**: 即拍即分析，秒级反馈
- **📈 数据洞察**: 个人形象成长轨迹，量化提升过程
- **🎯 个性化**: 基于用户偏好的定制化建议

---

## 🛠️ 技术栈

### 前端技术
- **框架**: React 18 + TypeScript + Vite
- **样式**: Tailwind CSS + 响应式设计
- **图表**: Recharts (雷达图、趋势图)
- **状态管理**: Zustand
- **图标**: Lucide React
- **提示**: Sonner

### 后端技术
- **服务器**: Express 4 + Node.js
- **文件上传**: Multer
- **数据库**: Supabase (PostgreSQL)
- **存储**: Supabase Storage
- **AI 集成**: qwen3-vl-flash (DashScope)

### 开发工具
- **构建工具**: Vite + TypeScript
- **代码规范**: ESLint + Prettier
- **包管理**: pnpm
- **部署**: Vercel (前端) + Railway/Render (后端)

---

## 📁 项目结构

```
LumiVibe光感日记/
├── 📄 README.md
├── 🔧 .env                    # 环境变量配置
├── 📦 package.json            # 项目依赖与脚本
├── 🖥️ api/                    # 后端 API 服务
│   ├── app.ts                 # Express 应用入口
│   ├── server.ts              # 开发服务器启动
│   ├── lib/supabase.ts        # 后端 Supabase 客户端
│   └── routes/                # API 路由模块
│       ├── auth.ts            # 用户认证
│       ├── photos.ts          # 照片上传与分析
│       ├── chat.ts            # AI 聊天功能
│       └── users.ts           # 用户管理
├── 🎨 src/                    # 前端源码
│   ├── App.tsx                # 根组件与路由
│   ├── pages/                 # 页面组件
│   │   ├── Home.tsx           # 首页
│   │   ├── Camera.tsx         # 拍照页
│   │   ├── Analysis.tsx       # 分析结果页
│   │   ├── Chat.tsx           # AI 聊天页
│   │   ├── History.tsx        # 历史记录页
│   │   └── Profile.tsx        # 个人中心页
│   ├── components/            # 通用组件
│   │   ├── ScoreRadar.tsx     # 雷达图组件
│   │   ├── BottomNavigation.tsx # 底部导航
│   │   ├── LoadingSpinner.tsx # 加载动画
│   │   └── Empty.tsx          # 空状态组件
│   └── lib/                   # 工具库
│       ├── supabase.ts        # 前端 Supabase 客户端
│       └── utils.ts           # 通用工具函数
├── 🗄️ supabase/               # 数据库迁移
│   └── migrations/
│       └── 001_initial_schema.sql
├── 📸 docs/                   # 项目文档与截图
│   ├── home.png
│   ├── camera.png
│   ├── analysis1.png
│   ├── analysis2.png
│   ├── history.png
│   └── result.png
└── ⚙️ 配置文件               # Vite、TypeScript、Tailwind 等
```

---

## 🚀 快速开始

### 📋 环境要求

- **Node.js**: >= 18 (推荐 >= 20，当前测试版本 Node 22)
- **包管理器**: pnpm (推荐) 或 npm
- **数据库**: Supabase 项目

### 📦 安装依赖

```bash
# 克隆项目
git clone <repository-url>
cd LumiVibe光感日记

# 安装依赖
pnpm install
```

### ⚙️ 环境配置

在项目根目录创建 `.env` 文件：

```env
# 🔑 Supabase 配置
# 前端使用 (src/lib/supabase.ts)
VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key

# 后端使用 (api/lib/supabase.ts)
SUPABASE_URL=https://YOUR-PROJECT.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# 🔐 认证与安全
JWT_SECRET=your-super-secret-jwt-key

# 🤖 AI 服务配置
DASHSCOPE_API_KEY=your-dashscope-api-key

# 📁 存储配置
STORAGE_BUCKET=photos
```

### 🏃‍♂️ 启动开发服务器

```bash
# 同时启动前后端服务
pnpm dev

# 或分别启动
pnpm run client:dev   # 前端: http://localhost:5173
pnpm run server:dev   # 后端: http://localhost:3001
```

### 🌐 访问应用

- **前端应用**: http://localhost:5173
- **后端 API**: http://localhost:3001
- **健康检查**: http://localhost:3001/api/health

### 🏗️ 构建与部署

```bash
# 构建前端
pnpm build

# 预览构建结果
pnpm preview

# 生产环境启动后端
pnpm run server:start
```

---

## 🔌 API 接口文档

### 📸 照片相关

| 方法 | 路径 | 描述 | 参数 |
|------|------|------|------|
| `POST` | `/api/photos/upload` | 上传并分析自拍 | `user-id` (header), `photo` (file) |
| `GET` | `/api/photos/user/:userId` | 获取用户照片列表 | `page`, `limit` (query) |
| `GET` | `/api/photos/:photoId` | 获取单条照片记录 | - |
| `DELETE` | `/api/photos/:photoId` | 删除照片 | - |

### 💬 聊天相关

| 方法 | 路径 | 描述 | 参数 |
|------|------|------|------|
| `POST` | `/api/chat/message` | 发送聊天消息 | `userId`, `message` (body) |
| `GET` | `/api/chat/history/:userId` | 获取聊天历史 | `page`, `limit` (query) |
| `DELETE` | `/api/chat/:messageId` | 删除聊天消息 | - |
| `DELETE` | `/api/chat/history/:userId` | 清空聊天历史 | - |

### 🔍 其他接口

| 方法 | 路径 | 描述 |
|------|------|------|
| `GET` | `/api/health` | 健康检查 |

---

## 🤖 AI 集成指南

当前项目使用占位实现，你可以将 `api/routes/photos.ts` 中的 `analyzePhoto` 方法替换为真实的 qwen3-vl-flash 调用：

```typescript
import axios from 'axios';

async function analyzePhotoViaQwen(imageBuffer: Buffer) {
  const base64 = imageBuffer.toString('base64');
  
  const response = await axios.post(
    'https://dashscope.aliyuncs.com/api/v1/services/aigc/image-understanding',
    {
      model: 'qwen3-vl-flash',
      input: [{
        image: base64,
        prompt: `请从以下三个维度对这张自拍进行评分（1-10分）：
        1. 穿搭协调度：服装搭配的和谐程度
        2. 妆容气质度：妆容与个人气质的匹配度
        3. 整体氛围感：照片传达的情绪和氛围
        
        请提供温暖鼓励的点评和具体的改进建议。`
      }]
    },
    {
      headers: {
        'Authorization': `Bearer ${process.env.DASHSCOPE_API_KEY}`,
        'Content-Type': 'application/json'
      }
    }
  );
  
  // 解析 AI 响应并映射为 AnalysisResult 结构
  return parseAIResponse(response.data);
}
```

---

## 🗄️ 数据库设计

### 核心表结构

- **users**: 用户基本信息
- **photos**: 照片记录与分析结果
- **analysis_results**: AI 分析详情
- **chat_messages**: 聊天记录

### 初始化数据库

```bash
# 运行迁移脚本
supabase db reset
supabase db push
```

---

## 🎨 设计系统

### 🌈 色彩方案

- **主色调**: 珊瑚粉 `#FF6B6B` - 温暖、活力
- **辅助色**: 薄荷绿 `#4ECDC4` - 清新、舒缓
- **中性色**: 
  - 深灰 `#2D3748` - 文字主色
  - 浅灰 `#F7FAFC` - 背景色
  - 白色 `#FFFFFF` - 卡片背景

### 📝 字体规范

- **标题**: 18-24px, 苹方/思源黑体, font-weight: 600
- **正文**: 14-16px, 苹方/思源黑体, font-weight: 400
- **小字**: 12px, font-weight: 400

### 🎯 设计原则

- **卡片式布局**: 清晰的信息层次
- **大量留白**: 营造舒适的视觉体验
- **圆角设计**: 8px-16px 圆角，柔和友好
- **轻微阴影**: 提升层次感，避免扁平化

---

## 📈 开发规范

### 🔧 代码风格

- **ESLint**: 遵循项目配置的代码规范
- **Prettier**: 统一代码格式化
- **TypeScript**: 严格类型检查

### 📝 提交规范

```bash
feat: 新功能
fix: 修复 bug
docs: 文档更新
style: 代码格式调整
refactor: 代码重构
test: 测试相关
chore: 构建工具或辅助工具的变动
```

### 🌿 分支策略

- `main`: 主分支，生产环境代码
- `develop`: 开发分支
- `feature/*`: 功能分支
- `fix/*`: 修复分支
- `docs/*`: 文档分支

---

## 🗺️ 开发路线图

### 🎯 近期目标 (v1.0)

- [x] ✅ 基础 UI 框架搭建
- [x] ✅ 照片上传与展示功能
- [x] ✅ 三维度评分系统
- [x] ✅ AI 聊天基础功能
- [ ] 🔄 接入真实 qwen3-vl-flash 模型
- [ ] 🔄 用户认证系统完善

### 🚀 中期目标 (v2.0)

- [ ] 📱 PWA 支持与离线缓存
- [ ] 🎙️ 语音输入与语音回复
- [ ] 🌙 深色模式支持
- [ ] 🌍 国际化 (i18n) 支持
- [ ] 📊 高级数据分析与报告

### 🌟 长期目标 (v3.0)

- [ ] 💎 VIP 订阅与权益体系
- [ ] 🤝 社交功能与分享
- [ ] 🎨 个性化主题定制
- [ ] 🔔 智能提醒与推送
- [ ] 📈 AI 模型持续优化

---

## 🤝 贡献指南

我们欢迎所有形式的贡献！

### 🐛 报告问题

- 使用 [Issues](../../issues) 报告 bug
- 提供详细的复现步骤
- 包含环境信息和错误截图

### 💡 功能建议

- 在 [Issues](../../issues) 中提出新功能建议
- 详细描述功能需求和使用场景
- 欢迎提供设计稿或原型

### 🔧 代码贡献

1. Fork 本仓库
2. 创建功能分支: `git checkout -b feature/amazing-feature`
3. 提交更改: `git commit -m 'feat: add amazing feature'`
4. 推送分支: `git push origin feature/amazing-feature`
5. 提交 Pull Request

---

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

---

## 🙏 致谢

- **qwen3-vl-flash**: 提供强大的视觉理解能力
- **Supabase**: 优秀的后端即服务平台
- **React 生态**: 丰富的组件库和工具链
- **开源社区**: 无私的知识分享与贡献

---

<div align="center">

**🌟 如果这个项目对你有帮助，请给我们一个 Star！**

Made with ❤️ by LumiVibe Team

</div>
