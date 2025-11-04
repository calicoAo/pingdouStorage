const axios = require('axios')
const User = require('../models/User')

/**
 * 通过 code 获取微信 openid
 */
async function getWechatOpenId(code) {
  const appid = process.env.WECHAT_APPID
  const secret = process.env.WECHAT_SECRET
  
  if (!appid || !secret) {
    throw new Error('微信配置未设置')
  }

  const url = `https://api.weixin.qq.com/sns/jscode2session?appid=${appid}&secret=${secret}&js_code=${code}&grant_type=authorization_code`
  
  try {
    const response = await axios.get(url)
    const { openid, session_key, errcode, errmsg } = response.data
    
    if (errcode) {
      throw new Error(errmsg || '获取 openid 失败')
    }
    
    if (!openid) {
      throw new Error('未获取到 openid')
    }
    
    return { openid, session_key }
  } catch (error) {
    console.error('获取微信 openid 失败:', error)
    throw error
  }
}

/**
 * 登录或注册用户
 */
async function loginOrRegister(openid) {
  let user = await User.findOne({ openid })
  
  if (!user) {
    // 新用户注册
    user = await User.create({
      openid,
      threshold: 50
    })
    
    console.log('新用户注册:', user._id)
  }
  
  return user
}

module.exports = {
  getWechatOpenId,
  loginOrRegister
}
