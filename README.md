# 拼豆库存管理小程序

基于微信小程序的拼豆库存管理工具，支持库存管理、图纸识别、自动扣减等功能。

## 项目结构

```
.
├── client/          # 前端项目（Taro + React + TypeScript）
├── server/          # 后端项目（Node.js + Express + MongoDB）
├── function.md      # 功能设计文档
└── techSpecDoc.md   # 技术选型文档
```

## 快速开始

### 安装依赖

```bash
# 安装前端依赖
cd client && npm install

# 安装后端依赖
cd server && npm install
```

### 开发环境

```bash
# 启动后端服务
npm run dev:server

# 启动前端开发（微信小程序）
npm run dev:client
```

### 环境配置

在 `server/.env` 文件中配置：
- MongoDB 连接地址
- 微信小程序 AppID 和 AppSecret
- 百度 OCR API Key 和 Secret Key
- JWT 密钥

## 技术栈

- **前端**: Taro + React + TypeScript + TailwindCSS
- **后端**: Node.js + Express + MongoDB (Mongoose)
- **OCR**: 百度通用文字识别 API
- **部署**: 支持腾讯云 / Vercel / Docker

## 功能特性

- ✅ 微信登录
- ✅ 库存管理（初始化、修改、查询）
- ✅ 图纸识别与自动扣减
- ✅ 阈值提醒
- ✅ 库存导出
- ✅ 色号映射（Mard/Artkal/Perler）

## 开发计划

详见 `function.md` 和 `techSpecDoc.md`
