# LumiVibe光感日记 - 技术架构文档

## 1. 架构设计

```mermaid
graph TD
    A[用户浏览器/移动端] --> B[React前端应用]
    B --> C[Express.js后端服务]
    C --> D[Supabase数据库]
    C --> E[Qwen3-VL-Flash API]
    C --> F[文件存储服务]
    C --> G[Redis缓存]

    subgraph "前端层"
        B
    end

    subgraph "后端层"
        C
        G
    end

    subgraph "数据层"
        D
        F
    end

    subgraph "外部服务"
        E
    end
```

## 2. 技术描述

* **前端**: React\@18 + TypeScript + Tailwind CSS + Vite + PWA

* **后端**: Express.js\@4 + TypeScript + Multer (文件上传)

* **数据库**: Supabase (PostgreSQL)

* **AI服务**: Qwen3-VL-Flash API集成

* **缓存**: Redis (分析结果缓存)

* **文件存储**: Supabase Storage

* **实时通信**: Socket.io (AI聊天功能)

## 3. 路由定义

| 路由            | 用途                 |
| ------------- | ------------------ |
| /             | 首页，显示今日打卡状态和历史概览   |
| /camera       | 拍照分析页面，相机拍摄和相册上传   |
| /analysis/:id | 分析结果页面，显示AI评分和点评   |
| /chat         | AI聊天页面，与AI助手实时对话   |
| /history      | 历史记录页面，查看过往分析记录和趋势 |
| /profile      | 个人中心页面，用户信息和设置管理   |
| /login        | 登录页面，用户身份验证        |
| /register     | 注册页面，新用户注册         |

## 4. API定义

### 4.1 核心API

**用户认证相关**

```
POST /api/auth/register
```

请求参数:

| 参数名      | 参数类型   | 是否必需 | 描述    |
| -------- | ------ | ---- | ----- |
| phone    | string | true | 用户手机号 |
| password | string | true | 用户密码  |
| nickname | string | true | 用户昵称  |

响应:

| 参数名     | 参数类型    | 描述      |
| ------- | ------- | ------- |
| success | boolean | 注册是否成功  |
| token   | string  | JWT认证令牌 |
| user    | object  | 用户基本信息  |

**照片分析相关**

```
POST /api/analysis/upload
```

请求参数:

| 参数名    | 参数类型   | 是否必需 | 描述      |
| ------ | ------ | ---- | ------- |
| image  | file   | true | 上传的照片文件 |
| userId | string | true | 用户ID    |

响应:

| 参数名         | 参数类型   | 描述        |
| ----------- | ------ | --------- |
| analysisId  | string | 分析记录ID    |
| scores      | object | 三维度评分结果   |
| comment     | string | AI生成的点评内容 |
| suggestions | array  | 提升建议列表    |

**AI聊天相关**

```
POST /api/chat/message
```

请求参数:

| 参数名     | 参数类型   | 是否必需  | 描述      |
| ------- | ------ | ----- | ------- |
| message | string | true  | 用户发送的消息 |
| userId  | string | true  | 用户ID    |
| context | object | false | 聊天上下文信息 |

响应:

| 参数名         | 参数类型   | 描述     |
| ----------- | ------ | ------ |
| reply       | string | AI回复内容 |
| suggestions | array  | 相关建议   |
| timestamp   | string | 消息时间戳  |

示例请求:

```json
{
  "message": "今天的妆容怎么样？",
  "userId": "user_123",
  "context": {
    "lastAnalysisId": "analysis_456"
  }
}
```

## 5. 服务器架构图

```mermaid
graph TD
    A[客户端请求] --> B[路由层 Router]
    B --> C[中间件层 Middleware]
    C --> D[控制器层 Controller]
    D --> E[服务层 Service]
    E --> F[数据访问层 Repository]
    F --> G[(Supabase数据库)]
    
    E --> H[AI服务 AIService]
    H --> I[Qwen3-VL-Flash API]
    
    E --> J[缓存服务 CacheService]
    J --> K[(Redis缓存)]
    
    E --> L[文件服务 FileService]
    L --> M[Supabase Storage]

    subgraph 服务器
        B
        C
        D
        E
        F
        H
        J
        L
    end
```

## 6. 数据模型

### 6.1 数据模型定义

```mermaid
erDiagram
    USERS ||--o{ ANALYSIS_RECORDS : creates
    USERS ||--o{ CHAT_MESSAGES : sends
    ANALYSIS_RECORDS ||--o{ CHAT_MESSAGES : references

    USERS {
        uuid id PK
        string phone UK
        string password_hash
        string nickname
        string avatar_url
        string membership_type
        int daily_usage_count
        timestamp created_at
        timestamp updated_at
    }
    
    ANALYSIS_RECORDS {
        uuid id PK
        uuid user_id FK
        string image_url
        float outfit_score
        float makeup_score
        float atmosphere_score
        float overall_score
        text ai_comment
        json suggestions
        timestamp created_at
    }
    
    CHAT_MESSAGES {
        uuid id PK
        uuid user_id FK
        uuid analysis_id FK
        string message_type
        text content
        text ai_reply
        timestamp created_at
    }
```

### 6.2 数据定义语言

**用户表 (users)**

```sql
-- 创建用户表
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    phone VARCHAR(20) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    nickname VARCHAR(50) NOT NULL,
    avatar_url TEXT,
    membership_type VARCHAR(20) DEFAULT 'free' CHECK (membership_type IN ('free', 'vip')),
    daily_usage_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_users_phone ON users(phone);
CREATE INDEX idx_users_membership ON users(membership_type);

-- 设置权限
GRANT SELECT ON users TO anon;
GRANT ALL PRIVILEGES ON users TO authenticated;
```

**分析记录表 (analysis\_records)**

```sql
-- 创建分析记录表
CREATE TABLE analysis_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    outfit_score DECIMAL(3,1) CHECK (outfit_score >= 0 AND outfit_score <= 10),
    makeup_score DECIMAL(3,1) CHECK (makeup_score >= 0 AND makeup_score <= 10),
    atmosphere_score DECIMAL(3,1) CHECK (atmosphere_score >= 0 AND atmosphere_score <= 10),
    overall_score DECIMAL(3,1) CHECK (overall_score >= 0 AND overall_score <= 10),
    ai_comment TEXT NOT NULL,
    suggestions JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_analysis_user_id ON analysis_records(user_id);
CREATE INDEX idx_analysis_created_at ON analysis_records(created_at DESC);
CREATE INDEX idx_analysis_overall_score ON analysis_records(overall_score DESC);

-- 设置权限
GRANT SELECT ON analysis_records TO anon;
GRANT ALL PRIVILEGES ON analysis_records TO authenticated;
```

**聊天消息表 (chat\_messages)**

```sql
-- 创建聊天消息表
CREATE TABLE chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    analysis_id UUID REFERENCES analysis_records(id) ON DELETE SET NULL,
    message_type VARCHAR(20) DEFAULT 'text' CHECK (message_type IN ('text', 'voice')),
    content TEXT NOT NULL,
    ai_reply TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建索引
CREATE INDEX idx_chat_user_id ON chat_messages(user_id);
CREATE INDEX idx_chat_analysis_id ON chat_messages(analysis_id);
CREATE INDEX idx_chat_created_at ON chat_messages(created_at DESC);

-- 设置权限
GRANT SELECT ON chat_messages TO anon;
GRANT ALL PRIVILEGES ON chat_messages TO authenticated;

-- 初始化数据
INSERT INTO users (phone, password_hash, nickname, membership_type) VALUES
('13800138000', '$2b$10$example_hash', 'AI助手测试用户', 'vip');
```

