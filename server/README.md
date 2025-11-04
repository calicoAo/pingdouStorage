# 拼豆库存管理小程序 - 后端

基于 Node.js + Express + MongoDB 的后端服务。

## 快速开始

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 生产模式
npm start
```

## 项目结构

```
src/
├── routes/         # 路由
│   ├── user.js
│   ├── inventory.js
│   ├── ocr.js
│   ├── export.js
│   └── color.js
├── models/         # 数据模型
│   ├── User.js
│   ├── Inventory.js
│   ├── ColorMap.js
│   └── UsageRecord.js
├── services/       # 业务逻辑
│   ├── wechatService.js
│   ├── baiduOcr.js
│   └── parseTextService.js
├── middleware/     # 中间件
│   └── auth.js
└── config/         # 配置
    └── database.js
```

## API 接口

详见项目根目录的 `techSpecDoc.md`

## 环境变量

复制 `.env.example` 为 `.env` 并配置：

- `MONGODB_URI`: MongoDB 连接地址
- `WECHAT_APPID`: 微信小程序 AppID
- `WECHAT_SECRET`: 微信小程序 AppSecret
- `JWT_SECRET`: JWT 密钥
- `BAIDU_OCR_API_KEY`: 百度 OCR API Key
- `BAIDU_OCR_SECRET_KEY`: 百度 OCR Secret Key
- `BEAD_WEIGHT_PER_PIECE`: 每颗豆子重量（默认 0.05g）

## 技术栈

- Express 4.18
- MongoDB (Mongoose 7.0)
- JWT 认证
- 百度 OCR API
