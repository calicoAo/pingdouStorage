const mongoose = require('mongoose')

const usageRecordSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  source: {
    type: String,
    enum: ['ocr', 'manual'],
    default: 'manual'
  },
  colors: [{
    color: String,
    amount: Number
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
})

module.exports = mongoose.model('UsageRecord', usageRecordSchema)
