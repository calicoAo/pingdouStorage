const express = require('express')
const router = express.Router()
const authMiddleware = require('../middleware/auth')
const Inventory = require('../models/Inventory')
const User = require('../models/User')

// 所有路由都需要认证
router.use(authMiddleware)

/**
 * GET /api/export/shortage
 * 导出不足列表
 */
router.get('/shortage', async (req, res, next) => {
  try {
    const userId = req.userId
    const user = await User.findById(userId)
    const threshold = user?.threshold || 50

    const lowStockItems = await Inventory.find({
      userId,
      amount: { $lt: threshold }
    }).sort({ color: 1 })

    // 生成文本格式
    let text = '需补豆：（mard色号）\n'
    
    if (lowStockItems.length === 0) {
      text += '无需要补货的色号\n'
    } else {
      lowStockItems.forEach(item => {
        text += `${item.color} - ${item.amount}g\n`
      })
    }

    res.json({
      success: true,
      text,
      count: lowStockItems.length,
      items: lowStockItems.map(item => ({
        color: item.color,
        amount: item.amount
      }))
    })
  } catch (error) {
    next(error)
  }
})

module.exports = router
