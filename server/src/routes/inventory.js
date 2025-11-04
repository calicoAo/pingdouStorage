const express = require('express')
const router = express.Router()
const authMiddleware = require('../middleware/auth')
const Inventory = require('../models/Inventory')
const User = require('../models/User')
const { parseInventoryText, validateParseResult } = require('../services/parseTextService')

// 所有路由都需要认证
router.use(authMiddleware)

/**
 * POST /api/inventory/init
 * 初始化库存（文本解析）
 */
router.post('/init', async (req, res, next) => {
  try {
    const { text } = req.body
    const userId = req.userId

    if (!text) {
      return res.status(400).json({
        success: false,
        message: '缺少文本参数'
      })
    }

    // 解析文本
    const items = parseInventoryText(text)
    const validation = validateParseResult(items)

    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: '解析失败',
        errors: validation.errors
      })
    }

    // 批量更新库存
    const operations = items.map(({ color, amount }) => ({
      updateOne: {
        filter: { userId, color },
        update: { $set: { color, amount, userId } },
        upsert: true
      }
    }))

    await Inventory.bulkWrite(operations)

    res.json({
      success: true,
      count: items.length,
      message: '库存初始化成功'
    })
  } catch (error) {
    next(error)
  }
})

/**
 * GET /api/inventory/list
 * 获取库存列表
 */
router.get('/list', async (req, res, next) => {
  try {
    const userId = req.userId
    const user = await User.findById(userId)
    const threshold = user?.threshold || 50

    const inventoryList = await Inventory.find({ userId })
      .sort({ color: 1 })

    const result = inventoryList.map(item => ({
      color: item.color,
      amount: item.amount,
      threshold
    }))

    res.json(result)
  } catch (error) {
    next(error)
  }
})

/**
 * POST /api/inventory/update
 * 更新库存
 */
router.post('/update', async (req, res, next) => {
  try {
    const { color, amount } = req.body
    const userId = req.userId

    if (!color || amount === undefined) {
      return res.status(400).json({
        success: false,
        message: '缺少参数'
      })
    }

    const inventory = await Inventory.findOneAndUpdate(
      { userId, color },
      { amount: Math.max(0, amount) },
      { upsert: true, new: true }
    )

    res.json({
      success: true,
      inventory
    })
  } catch (error) {
    next(error)
  }
})

/**
 * POST /api/inventory/deduct
 * 扣减库存（批量）
 */
router.post('/deduct', async (req, res, next) => {
  try {
    const { colors } = req.body // [{ color, amount }, ...]
    const userId = req.userId

    if (!Array.isArray(colors)) {
      return res.status(400).json({
        success: false,
        message: 'colors 必须是数组'
      })
    }

    const warnings = []

    for (const { color, amount } of colors) {
      const inventory = await Inventory.findOne({ userId, color })

      if (!inventory) {
        warnings.push({ color, message: '库存不存在', amount: 0 })
        continue
      }

      const newAmount = Math.max(0, inventory.amount - amount)

      if (newAmount < inventory.amount) {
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

    res.json({
      success: true,
      warnings: warnings.length > 0 ? warnings : undefined
    })
  } catch (error) {
    next(error)
  }
})

module.exports = router
