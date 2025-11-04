import Taro from '@tarojs/taro'
import { ApiResponse, UserInfo, InventoryItem, DeductItem, OcrResult } from '../types'

const API_BASE_URL = process.env.TARO_APP_API_URL || 'http://localhost:3000/api'

// 获取存储的token
const getToken = (): string | null => {
  return Taro.getStorageSync('token') || null
}

// 设置token
export const setToken = (token: string) => {
  Taro.setStorageSync('token', token)
}

// 清除token
export const clearToken = () => {
  Taro.removeStorageSync('token')
}

// 通用请求方法
const request = async <T>(
  url: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> => {
  const token = getToken()
  
  const response = await Taro.request({
    url: `${API_BASE_URL}${url}`,
    method: (options.method as any) || 'GET',
    data: options.body ? JSON.parse(options.body) : undefined,
    header: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  if (response.statusCode >= 400) {
    throw new Error(response.data?.message || '请求失败')
  }

  return response.data
}

// 用户相关API
export const userApi = {
  // 微信登录
  login: async (code: string): Promise<{ token: string; user: UserInfo }> => {
    const response = await request<{ token: string; user: UserInfo }>('/user/login', {
      method: 'POST',
      body: JSON.stringify({ code }),
    })
    return response.data!
  },

  // 获取用户信息
  getUserInfo: async (): Promise<UserInfo> => {
    const response = await request<UserInfo>('/user/info')
    return response.data!
  },

  // 更新用户阈值
  updateThreshold: async (threshold: number): Promise<{ success: boolean }> => {
    return await request('/user/threshold', {
      method: 'POST',
      body: JSON.stringify({ threshold }),
    })
  },
}

// 库存相关API
export const inventoryApi = {
  // 初始化库存（文本解析）
  init: async (text: string): Promise<{ success: boolean; count: number }> => {
    return await request('/inventory/init', {
      method: 'POST',
      body: JSON.stringify({ text }),
    })
  },

  // 获取库存列表
  getList: async (): Promise<InventoryItem[]> => {
    const response = await request<InventoryItem[]>('/inventory/list')
    return response.data || []
  },

  // 更新库存
  update: async (color: string, amount: number): Promise<{ success: boolean }> => {
    return await request('/inventory/update', {
      method: 'POST',
      body: JSON.stringify({ color, amount }),
    })
  },

  // 批量扣减库存
  deduct: async (colors: DeductItem[]): Promise<{ success: boolean; warnings?: any[] }> => {
    return await request('/inventory/deduct', {
      method: 'POST',
      body: JSON.stringify({ colors }),
    })
  },
}

// OCR相关API
export const ocrApi = {
  // 上传图纸并识别
  recognize: async (imagePath: string): Promise<OcrResult> => {
    // 使用Taro.uploadFile上传图片
    const uploadRes = await Taro.uploadFile({
      url: `${API_BASE_URL}/ocr/recognize`,
      filePath: imagePath,
      name: 'image',
      header: {
        Authorization: `Bearer ${getToken()}`,
      },
    })

    const data = JSON.parse(uploadRes.data)
    if (!data.success) {
      throw new Error(data.message || '识别失败')
    }

    return data.data
  },
}

// 颜色映射API
export const colorApi = {
  // 获取颜色映射列表
  getColorMap: async (): Promise<any[]> => {
    const response = await request<any[]>('/color/list')
    return response.data || []
  },

  // 获取单个颜色的映射
  getColorInfo: async (mardCode: string): Promise<any> => {
    const response = await request<any>(`/color/${mardCode}`)
    return response.data
  },
}
