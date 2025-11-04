# 拼豆库存管理小程序 - 技术选型与实现文档

## 一、技术栈概览

| 模块 | 技术 | 说明 |
|------|------|------|
| 前端 | **Taro + React + TypeScript + TailwindCSS** | 微信小程序跨端框架 |
| 后端 | **Node.js (Express)** | 提供API服务 |
| 数据库 | **MongoDB (Mongoose)** | 适合文档结构存储、用户-库存映射 |
| AI/识别 | **百度OCR API** | 图纸底部用色识别 |
| 部署 | **腾讯云 / Vercel / Docker** | 云部署与服务稳定性 |
| 鉴权 | **微信小程序登录 + JWT** | 登录态验证 |

---

## 二、模块划分

### 1. 前端结构（Taro + React）
src/
├─ pages/
│ ├─ index/ # 首页（库存总览）
│ ├─ upload/ # 图纸上传与识别
│ ├─ inventory/ # 库存详情与管理
│ ├─ settings/ # 用户设置（阈值、导出）
├─ components/
│ ├─ ColorCard.tsx # 颜色卡片组件
│ ├─ UploadBox.tsx # 上传框
│ ├─ ThresholdInput.tsx # 阈值输入
├─ services/
│ ├─ api.ts # 接口封装
├─ utils/
│ ├─ parseText.ts # 文本库存解析逻辑

### 2. 后端结构（Node + Express）
src/
├─ routes/
│ ├─ user.js
│ ├─ inventory.js
│ ├─ ocr.js
│ ├─ color.js
├─ services/
│ ├─ baiduOcr.js # 百度OCR API封装
│ ├─ parseTextService.js # 文本解析逻辑
├─ models/
│ ├─ User.js
│ ├─ Inventory.js
│ ├─ ColorMap.js


---

## 三、主要接口定义（API设计）

### `/api/user/login`
- **POST**
- 输入：微信 `code`
- 输出：`token`、用户信息
- 功能：微信登录 & 用户注册

### `/api/inventory/init`
- **POST**
- 输入：文本内容
- 流程：文本解析 → 生成色号-数量映射 → 写入数据库
- 输出：导入成功记录

### `/api/inventory/list`
- **GET**
- 输出：当前库存列表（带阈值状态）

### `/api/inventory/update`
- **POST**
- 输入：`{ color, amount }`
- 功能：手动调整库存

### `/api/ocr/upload`
- **POST**
- 输入：上传图纸图片（base64）
- 调用百度OCR → 提取用色 → 扣减库存

### `/api/export/shortage`
- **GET**
- 输出：文本内容（不足豆色号+数量）

---

## 四、AI / OCR 技术要求

| 模块 | 工具 | 要求说明 |
|------|------|----------|
| OCR识别 | 百度OCR通用文字识别（标准版） | 精度高，支持中英文、数字混排 |
| 文本解析 | Node.js 内部正则 + 可选OpenAI/GPT接口 | 根据中文描述解析色号与数量 |
| 模糊识别 | 若识别出错可提示用户手动确认 | 如“e11微500g”识别为50g |

---

## 五、性能与体验要求
- 上传图纸大小限制：≤5MB。
- OCR识别延时 ≤ 3秒。
- 本地缓存最近库存数据。
- 界面响应 ≤ 200ms。
- Tailwind + 卡片式 UI，色块清晰、信息密度适中。

---

## 六、未来扩展点
- 统计分析模块（图表：用豆趋势、常用颜色）。
- 多端适配（网页端 + 小程序端共享逻辑）。
- AI 语义解析升级为模型接口（支持自然语言交互）。

---
