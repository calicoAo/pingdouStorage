# 拼豆库存管理小程序 - 项目结构说明

## 目录结构

```
pingdouStorage/
├── client/                     # 前端项目（Taro + React + TypeScript）
│   ├── src/
│   │   ├── pages/             # 页面
│   │   │   ├── index/         # 首页（库存总览）
│   │   │   ├── inventory/     # 库存管理
│   │   │   ├── upload/        # 图纸上传
│   │   │   └── settings/       # 设置
│   │   ├── components/        # 组件
│   │   │   └── ColorCard.tsx  # 颜色卡片组件
│   │   ├── services/          # API 服务
│   │   │   └── api.ts         # API 封装
│   │   └── utils/             # 工具函数
│   │       └── parseText.ts   # 文本解析工具
│   ├── config/                # Taro 配置
│   ├── assets/                # 静态资源
│   ├── app.config.ts          # 小程序配置
│   ├── app.tsx                # 应用入口
│   └── package.json
│
├── server/                     # 后端项目（Node.js + Express + MongoDB）
│   ├── src/
│   │   ├── routes/            # 路由
│   │   │   ├── user.js        # 用户相关
│   │   │   ├── inventory.js   # 库存相关
│   │   │   ├── ocr.js         # OCR 识别
│   │   │   ├── export.js      # 导出功能
│   │   │   └── color.js       # 色号映射
│   │   ├── models/            # 数据模型
│   │   │   ├── User.js        # 用户模型
│   │   │   ├── Inventory.js   # 库存模型
│   │   │   ├── ColorMap.js    # 色号映射模型
│   │   │   └── UsageRecord.js # 使用记录模型
│   │   ├── services/          # 业务逻辑
│   │   │   ├── wechatService.js    # 微信服务
│   │   │   ├── baiduOcr.js         # 百度 OCR
│   │   │   └── parseTextService.js # 文本解析
│   │   ├── middleware/        # 中间件
│   │   │   └── auth.js        # 认证中间件
│   │   ├── config/            # 配置
│   │   │   └── database.js    # 数据库连接
│   │   └── index.js           # 服务入口
│   ├── .env.example           # 环境变量示例
│   └── package.json
│
├── function.md                # 功能设计文档
├── techSpecDoc.md            # 技术选型文档
├── SETUP.md                  # 安装配置指南
├── README.md                 # 项目说明
└── package.json              # 根目录配置文件
```

## 技术栈

### 前端
- **框架**: Taro 3.6.0
- **UI**: React 18 + TypeScript
- **样式**: TailwindCSS + SCSS
- **构建**: Webpack 5

### 后端
- **框架**: Express 4.18
- **数据库**: MongoDB (Mongoose 7.0)
- **认证**: JWT
- **OCR**: 百度通用文字识别 API

## 核心功能模块

### 1. 用户体系
- 微信登录
- 用户设置（阈值配置）

### 2. 库存管理
- 文本初始化库存
- 库存列表展示
- 手动修改库存
- 阈值提醒
- 库存导出

### 3. 图纸识别
- 图片上传
- OCR 识别
- 自动扣减库存

### 4. 色号映射
- Mard 标准色卡
- 其他品牌映射（Artkal、Perler、Hama）

## API 接口

### 用户相关
- `POST /api/user/login` - 微信登录
- `GET /api/user/info` - 获取用户信息

### 库存相关
- `POST /api/inventory/init` - 初始化库存
- `GET /api/inventory/list` - 获取库存列表
- `POST /api/inventory/update` - 更新库存
- `POST /api/inventory/deduct` - 扣减库存

### OCR 相关
- `POST /api/ocr/upload` - 上传图片识别

### 导出相关
- `GET /api/export/shortage` - 导出不足列表

### 色号相关
- `GET /api/color/list` - 获取色号列表
- `GET /api/color/:mard` - 获取特定色号映射

## 数据库模型

### User（用户）
- openid: 微信 openid
- nickname: 昵称
- threshold: 库存阈值
- createdAt/updatedAt: 时间戳

### Inventory（库存）
- userId: 用户 ID
- color: 色号
- amount: 数量（克）
- createdAt/updatedAt: 时间戳

### ColorMap（色号映射）
- mard: Mard 色号
- artkal/perler/hama: 其他品牌色号
- hex: 颜色十六进制值
- name: 颜色名称

### UsageRecord（使用记录）
- userId: 用户 ID
- source: 来源（ocr/manual）
- colors: 使用颜色列表
- createdAt: 时间戳

## 开发流程

1. **环境准备**
   - 安装 Node.js 和 MongoDB
   - 配置环境变量

2. **启动后端**
   ```bash
   cd server
   npm install
   npm run dev
   ```

3. **启动前端**
   ```bash
   cd client
   npm install
   npm run dev:weapp
   ```

4. **测试**
   - 使用微信开发者工具打开 `client/dist`
   - 测试各个功能模块

## 注意事项

1. 确保 MongoDB 服务运行
2. 配置正确的微信小程序 AppID 和 AppSecret
3. 配置百度 OCR API 密钥
4. 前端 API 地址配置正确
5. 数据库连接字符串配置正确

## 扩展方向

- 支持 Excel/CSV 导入
- 自定义品牌色表
- AI 图案识别生成图纸
- 统计分析功能（用量趋势、常用颜色）
