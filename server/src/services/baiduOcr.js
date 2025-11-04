const axios = require('axios')
const fs = require('fs')

/**
 * 获取百度 OCR Access Token
 */
async function getAccessToken() {
  const apiKey = process.env.BAIDU_OCR_API_KEY
  const secretKey = process.env.BAIDU_OCR_SECRET_KEY
  
  if (!apiKey || !secretKey) {
    throw new Error('百度 OCR 配置未设置')
  }

  const url = `https://aip.baidubce.com/oauth/2.0/token?grant_type=client_credentials&client_id=${apiKey}&client_secret=${secretKey}`
  
  try {
    const response = await axios.post(url)
    return response.data.access_token
  } catch (error) {
    console.error('获取百度 OCR Token 失败:', error)
    throw error
  }
}

/**
 * 调用百度 OCR 通用文字识别
 */
async function recognizeText(imageBase64) {
  try {
    const accessToken = await getAccessToken()
    const url = `https://aip.baidubce.com/rest/2.0/ocr/v1/general_basic?access_token=${accessToken}`
    
    const response = await axios.post(url, {
      image: imageBase64,
      image_type: 'BASE64'
    }, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    })
    
    if (response.data.error_code) {
      throw new Error(response.data.error_msg || 'OCR 识别失败')
    }
    
    // 提取识别结果
    const words = response.data.words_result?.map(item => item.words).join(' ') || ''
    
    return words
  } catch (error) {
    console.error('OCR 识别失败:', error)
    throw error
  }
}

/**
 * 从 OCR 结果中提取色号和数量
 * 示例格式：E12 - 120颗, H3 - 50颗
 */
function parseOcrResult(text) {
  const colors = []
  const patterns = [
    /([A-Z]\d+)\s*[-\u2014]\s*(\d+)\s*颗/g,  // E12 - 120颗
    /([A-Z]\d+)\s*[:\uFF1A]\s*(\d+)\s*颗/g,  // E12: 120颗
    /([A-Z]\d+)\s+(\d+)\s*颗/g                // E12 120颗
  ]
  
  for (const pattern of patterns) {
    let match
    while ((match = pattern.exec(text)) !== null) {
      const color = match[1].toUpperCase()
      const pieces = parseInt(match[2])
      
      // 转换为克数（每颗豆子 0.05g）
      const beadWeight = parseFloat(process.env.BEAD_WEIGHT_PER_PIECE || 0.05)
      const amount = pieces * beadWeight
      
      colors.push({ color, amount })
    }
  }
  
  // 去重并合并相同颜色
  const colorMap = new Map()
  colors.forEach(({ color, amount }) => {
    if (colorMap.has(color)) {
      colorMap.set(color, colorMap.get(color) + amount)
    } else {
      colorMap.set(color, amount)
    }
  })
  
  return Array.from(colorMap.entries()).map(([color, amount]) => ({
    color,
    amount: Math.round(amount * 100) / 100 // 保留2位小数
  }))
}

module.exports = {
  recognizeText,
  parseOcrResult
}
