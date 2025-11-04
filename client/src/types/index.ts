// API响应接口
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  [key: string]: any;
}

// 用户信息接口
export interface UserInfo {
  id: string;
  openid: string;
  nickname?: string;
  threshold: number; // 库存提醒阈值（单位：g）
}

// 库存项接口
export interface InventoryItem {
  color: string; // 色号，如 "H1", "E12"
  amount: number; // 库存数量（单位：g）
  threshold: number; // 阈值
}

// 颜色映射接口
export interface ColorMap {
  mard: string;
  artkal?: string;
  perler?: string;
  hama?: string;
  hex: string; // 颜色十六进制值
  name?: string; // 颜色名称
}

// 库存扣减项
export interface DeductItem {
  color: string;
  amount: number; // 扣减数量（g）
}

// 库存警告
export interface InventoryWarning {
  color: string;
  message: string;
  original?: number;
  requested?: number;
  remaining?: number;
  amount?: number;
}

// OCR识别结果
export interface OcrResult {
  colors: DeductItem[]; // 识别到的色号和数量
  rawText?: string; // 原始识别文本
}

// Tab类型枚举已移至 components/TabBar/index.tsx

// Card组件使用的状态枚举（保留用于兼容）
export enum RouteStatus {
  NORMAL = 0,
  DISABLED = 1,
  COMING_SOON = 2
} 