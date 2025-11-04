/**
 * 文本库存解析服务
 * 支持格式：
 * - "从h1-h5各500g，e1-e4各100g，e11为500g"
 * - "除h1、e1外其余各100g"
 */

function parseInventoryText(text) {
  const result = new Map()
  const normalizedText = text.replace(/\s+/g, '')

  // 解析规则1: "从h1-h5各500g"
  const rangePattern = /从([a-z])(\d+)-([a-z])(\d+)各(\d+(?:\.\d+)?)g/gi
  let match

  while ((match = rangePattern.exec(normalizedText)) !== null) {
    const prefix1 = match[1].toUpperCase()
    const startNum = parseInt(match[2])
    const prefix2 = match[3].toUpperCase()
    const endNum = parseInt(match[4])
    const amount = parseFloat(match[5])

    if (prefix1 === prefix2 && startNum <= endNum) {
      for (let i = startNum; i <= endNum; i++) {
        const color = `${prefix1}${i}`
        result.set(color, amount)
      }
    }
  }

  // 解析规则2: "h1、e1各100g" 或单独指定 "e11为500g"
  const singlePattern = /([a-z])(\d+)(?:为|各)?(\d+(?:\.\d+)?)g/gi
  while ((match = singlePattern.exec(normalizedText)) !== null) {
    const prefix = match[1].toUpperCase()
    const num = match[2]
    const amount = parseFloat(match[3])
    const color = `${prefix}${num}`
    result.set(color, amount)
  }

  // 解析规则3: "除h1、e1外其余各100g"
  const excludePattern = /除([a-z]\d+(?:[、,]([a-z]\d+))*?)外其余各(\d+(?:\.\d+)?)g/gi
  if ((match = excludePattern.exec(normalizedText)) !== null) {
    const excludedColors = match[1].split(/[、,]/).map(c => {
      const m = c.match(/([a-z])(\d+)/i)
      if (m) return `${m[1].toUpperCase()}${m[2]}`
      return null
    }).filter(Boolean)

    const defaultAmount = parseFloat(match[3])

    // 为已存在的颜色设置默认值（排除指定颜色）
    const existingColors = Array.from(result.keys())
    existingColors.forEach(color => {
      if (!excludedColors.includes(color) && !result.has(color)) {
        result.set(color, defaultAmount)
      }
    })
  }

  // 转换为数组
  return Array.from(result.entries()).map(([color, amount]) => ({
    color,
    amount
  }))
}

/**
 * 验证解析结果
 */
function validateParseResult(items) {
  const errors = []

  if (items.length === 0) {
    errors.push('未能解析到任何库存数据')
  }

  items.forEach(item => {
    if (!item.color || !/^[A-Z]\d+$/.test(item.color)) {
      errors.push(`无效的色号格式: ${item.color}`)
    }
    if (!item.amount || item.amount <= 0) {
      errors.push(`无效的数量: ${item.color} - ${item.amount}`)
    }
  })

  return {
    valid: errors.length === 0,
    errors
  }
}

module.exports = {
  parseInventoryText,
  validateParseResult
}
