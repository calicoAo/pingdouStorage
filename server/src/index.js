const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
require('dotenv').config()
const connectDB = require('./config/database')

// 连接数据库
connectDB()

const app = express()

// 中间件
app.use(cors())
app.use(bodyParser.json({ limit: '10mb' }))
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }))

// 路由
app.use('/api/user', require('./routes/user'))
app.use('/api/inventory', require('./routes/inventory'))
app.use('/api/ocr', require('./routes/ocr'))
app.use('/api/export', require('./routes/export'))
app.use('/api/color', require('./routes/color'))

// 健康检查
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: '拼豆库存管理服务运行中' })
})

// 错误处理
app.use((err, req, res, next) => {
  console.error('Error:', err)
  res.status(err.status || 500).json({
    success: false,
    message: err.message || '服务器内部错误'
  })
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`服务器运行在端口 ${PORT}`)
})
