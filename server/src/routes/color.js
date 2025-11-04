const express = require('express')
const router = express.Router()
const ColorMap = require('../models/ColorMap')

/**
 * GET /api/color/list
 * 获取色号映射列表
 */
router.get('/list', async (req, res, next) => {
  try {
    const colors = await ColorMap.find().sort({ mard: 1 })
    res.json({
      success: true,
      colors
    })
  } catch (error) {
    next(error)
  }
})

/**
 * GET /api/color/:mard
 * 获取特定 Mard 色号的映射信息
 */
router.get('/:mard', async (req, res, next) => {
  try {
    const { mard } = req.params
    const color = await ColorMap.findOne({ mard: mard.toUpperCase() })

    if (!color) {
      return res.status(404).json({
        success: false,
        message: '色号不存在'
      })
    }

    res.json({
      success: true,
      color
    })
  } catch (error) {
    next(error)
  }
})

module.exports = router
