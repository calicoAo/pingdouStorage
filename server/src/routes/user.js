const express = require('express')
const jwt = require('jsonwebtoken')
const router = express.Router()
const { getWechatOpenId, loginOrRegister } = require('../services/wechatService')
const User = require('../models/User')

/**
 * POST /api/user/login
 * 微信登录
 */
router.post('/login', async (req, res, next) => {
  try {
    const { code } = req.body

    if (!code) {
      return res.status(400).json({
        success: false,
        message: '缺少 code 参数'
      })
    }

    // 获取 openid
    const { openid } = await getWechatOpenId(code)

    // 登录或注册用户
    const user = await loginOrRegister(openid)

    // 生成 JWT token
    const token = jwt.sign(
      { userId: user._id, openid: user.openid },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    )

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        openid: user.openid,
        nickname: user.nickname,
        threshold: user.threshold
      }
    })
  } catch (error) {
    next(error)
  }
})

/**
 * GET /api/user/info
 * 获取用户信息（需要认证）
 */
const authMiddleware = require('../middleware/auth')
router.get('/info', authMiddleware, async (req, res, next) => {
  try {
    const userId = req.userId
    const user = await User.findById(userId)

    if (!user) {
      return res.status(404).json({
        success: false,
        message: '用户不存在'
      })
    }

    res.json({
      success: true,
      user: {
        id: user._id,
        openid: user.openid,
        nickname: user.nickname,
        threshold: user.threshold
      }
    })
  } catch (error) {
    next(error)
  }
})

module.exports = router
