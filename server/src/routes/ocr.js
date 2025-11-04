const express = require('express')
const router = express.Router()
const authMiddleware = require('../middleware/auth')
const { recognizeText, parseOcrResult } = require('../services/baiduOcr')
const Inventory = require('../models/Inventory')
const UsageRecord = require('../models/UsageRecord')

// 所有路由都需要认证
router.use(authMiddleware)

/**
 * POST /api/ocr/upload
 * 上传图片进行 OCR 识别并扣减库存
 */
router.post('/upload', async (req, res, next) => {
  try {
    const { image } = req.body // base64 格式
    const userId = req.userId

    if (!image) {
      return res.status(400).json({
        success: false,
        message: '缺少图片数据'
      })
    }

    // OCR 识别
    const ocrText = await recognizeText(image)
    
    // 解析色号和数量
    const colors = parseOcrResult(ocrText)

    if (colors.length === 0) {
      return res.status(400).json({
        success: false,
        message: '未能识别到色号和数量信息',
        ocrText
      })
    }

    // 扣减库存
    const warnings = []
    for (const { color, amount } of colors) {
      const inventory = await Inventory.findOne({ userId, color })

      if (!inventory) {
        warnings.push({ color, message: '库存不存在', amount })
        continue
      }

      const newAmount = Math.max(0, inventory.amount - amount)
      
      if (inventory.amount < amount) {
        warnings.push({
          color,
          message: '库存不足',
          original: inventory.amount,
          requested: amount,
          remaining: newAmount
        })
      }

      inventory.amount = newAmount
      await inventory.save()
    }

    // 记录使用记录
    await UsageRecord.create({
      userId,
      source: 'ocr',
      colors
    })

    res.json({
      success: true,
      colors,
      warnings: warnings.length > 0 ? warnings : undefined,
      message: '识别并扣减成功'
    })
  } catch (error) {
    next(error)
  }
})

module.exports = router
