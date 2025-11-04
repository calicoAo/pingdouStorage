const mongoose = require('mongoose')

const colorMapSchema = new mongoose.Schema({
  mard: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  artkal: {
    type: String,
    default: ''
  },
  perler: {
    type: String,
    default: ''
  },
  hama: {
    type: String,
    default: ''
  },
  hex: {
    type: String,
    default: '#ffffff'
  },
  name: {
    type: String,
    default: ''
  }
})

module.exports = mongoose.model('ColorMap', colorMapSchema)
