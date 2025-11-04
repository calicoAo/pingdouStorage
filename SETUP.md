# 拼豆库存管理小程序 - 安装配置指南

## 一、环境要求

- Node.js >= 14.0.0
- MongoDB >= 4.0
- npm 或 yarn

## 二、后端配置

### 1. 安装依赖

```bash
cd server
npm install
```

### 2. 配置环境变量

复制 `.env.example` 为 `.env` 并填写配置：

```bash
cp .env.example .env
```

编辑 `.env` 文件，配置以下信息：

- **MONGODB_URI**: MongoDB 数据库连接地址
  - 本地开发：`mongodb://localhost:27017/pingdou-storage`
  - 云数据库：使用 MongoDB Atlas 或腾讯云 MongoDB 的连接字符串

- **WECHAT_APPID**: 微信小程序 AppID
- **WECHAT_SECRET**: 微信小程序 AppSecret
  - 在微信公众平台（https://mp.weixin.qq.com/）获取

- **JWT_SECRET**: JWT 密钥（任意字符串，建议使用随机生成的长字符串）

- **BAIDU_OCR_API_KEY**: 百度 OCR API Key
- **BAIDU_OCR_SECRET_KEY**: 百度 OCR Secret Key
  - 在百度智能云（https://cloud.baidu.com/）开通通用文字识别服务获取

- **BEAD_WEIGHT_PER_PIECE**: 每颗豆子的平均重量（单位：g），默认 0.05

### 3. 启动 MongoDB

确保 MongoDB 服务正在运行：

```bash
# macOS (使用 Homebrew)
brew services start mongodb-community

# 或直接运行
mongod
```

### 4. 启动后端服务

```bash
# 开发模式（自动重启）
npm run dev

# 生产模式
npm start
```

后端服务将运行在 `http://localhost:3000`

## 三、前端配置

### 1. 安装依赖

```bash
cd client
npm install
```

### 2. 配置 API 地址

在 `src/services/api.ts` 中配置后端 API 地址：

```typescript
const BASE_URL = process.env.TARO_APP_API_URL || 'http://localhost:3000/api'
```

或者创建 `.env` 文件：

```
TARO_APP_API_URL=http://localhost:3000/api
```

### 3. 配置小程序 AppID

在 `project.config.json` 中修改 `appid` 为你的微信小程序 AppID。

### 4. 启动开发

```bash
# 微信小程序开发模式
npm run dev:weapp
```

使用微信开发者工具打开 `client/dist` 目录进行预览。

### 5. 构建生产版本

```bash
npm run build:weapp
```

## 四、数据库初始化

### 初始化色号映射表（可选）

可以使用 MongoDB 客户端或脚本导入 Mard 221 色标准色卡数据。

示例数据结构：

```javascript
{
  "mard": "H1",
  "artkal": "A001",
  "perler": "P001",
  "hama": "H001",
  "hex": "#FFFFFF",
  "name": "白色"
}
```

## 五、测试 API

启动后端后，可以访问：

- 健康检查：`http://localhost:3000/health`
- API 文档：查看 `techSpecDoc.md` 中的接口定义

## 六、常见问题

### 1. MongoDB 连接失败

- 检查 MongoDB 服务是否运行
- 检查连接字符串是否正确
- 检查网络防火墙设置

### 2. 微信登录失败

- 检查 AppID 和 AppSecret 是否正确
- 确保在小程序后台配置了服务器域名白名单

### 3. OCR 识别失败

- 检查百度 OCR API Key 和 Secret Key
- 确认已开通通用文字识别服务
- 检查账户余额是否充足

### 4. 前端无法连接后端

- 检查后端服务是否运行
- 检查 API 地址配置是否正确
- 检查跨域设置（后端已配置 CORS）

## 七、部署

### 后端部署

推荐使用以下平台：
- 腾讯云 CVM + Node.js
- Vercel
- Docker 容器部署

### 前端部署

- 使用微信开发者工具上传代码到微信小程序后台
- 提交审核并发布
