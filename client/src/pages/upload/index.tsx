import { View, Text, Button, Image } from '@tarojs/components'
import { useLoad, navigateBack, showToast, showLoading, hideLoading, chooseImage, previewImage } from '@tarojs/taro'
import { useState } from 'react'
import { ocrApi, inventoryApi } from '../../services/api'
import { DeductItem } from '../../types'
import { PrimaryButton } from '../../components'
import './index.scss'

export default function Upload() {
  const [imagePath, setImagePath] = useState('')
  const [recognizedColors, setRecognizedColors] = useState<DeductItem[]>([])
  const [loading, setLoading] = useState(false)
  const [recognizing, setRecognizing] = useState(false)
  const [warnings, setWarnings] = useState<any[]>([])

  useLoad(() => {
    console.log('Upload page loaded.')
  })

  const handleChooseImage = async () => {
    try {
      const res = await chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera']
      })

      if (res.tempFilePaths && res.tempFilePaths.length > 0) {
        setImagePath(res.tempFilePaths[0])
        setRecognizedColors([])
        setWarnings([])
      }
    } catch (error: any) {
      showToast({
        title: '选择图片失败',
        icon: 'none'
      })
    }
  }

  const handleRecognize = async () => {
    if (!imagePath) {
      showToast({
        title: '请先选择图片',
        icon: 'none'
      })
      return
    }

    try {
      setRecognizing(true)
      showLoading({ title: '识别中...' })

      const result = await ocrApi.recognize(imagePath)
      
      setRecognizedColors(result.colors || [])
      hideLoading()
      
      if (result.colors && result.colors.length > 0) {
        showToast({
          title: `识别到 ${result.colors.length} 种颜色`,
          icon: 'success'
        })
      } else {
        showToast({
          title: '未识别到颜色信息',
          icon: 'none'
        })
      }
    } catch (error: any) {
      hideLoading()
      showToast({
        title: error.message || '识别失败',
        icon: 'none',
        duration: 3000
      })
    } finally {
      setRecognizing(false)
    }
  }

  const handleDeduct = async () => {
    if (recognizedColors.length === 0) {
      showToast({
        title: '请先识别图纸',
        icon: 'none'
      })
      return
    }

    try {
      setLoading(true)
      showLoading({ title: '扣减中...' })

      const result = await inventoryApi.deduct(recognizedColors)
      
      hideLoading()
      
      if (result.warnings && result.warnings.length > 0) {
        setWarnings(result.warnings)
        showToast({
          title: `扣减完成，有 ${result.warnings.length} 条警告`,
          icon: 'none',
          duration: 3000
        })
      } else {
        showToast({
          title: '扣减成功',
          icon: 'success',
          duration: 2000
        })
        setTimeout(() => {
          navigateBack()
        }, 2000)
      }
    } catch (error: any) {
      hideLoading()
      showToast({
        title: error.message || '扣减失败',
        icon: 'none'
      })
    } finally {
      setLoading(false)
    }
  }

  const handlePreviewImage = () => {
    if (imagePath) {
      previewImage({
        urls: [imagePath],
        current: imagePath
      })
    }
  }

  return (
    <View className='upload-page'>
      <View className='header'>
        <Text className='back-btn' onClick={() => navigateBack()}>←</Text>
        <Text className='title'>图纸识别</Text>
        <View style={{ width: '80px' }} />
      </View>

      <View className='content'>
        <View className='section'>
          <Text className='section-title'>上传拼豆图纸</Text>
          <Text className='section-desc'>
            上传拼豆图纸图片，系统会自动识别图纸底部的色号和用量信息。
          </Text>
        </View>

        <View className='image-section'>
          {imagePath ? (
            <View className='image-wrapper' onClick={handlePreviewImage}>
              <Image className='image' src={imagePath} mode='aspectFit' />
              <View className='image-overlay'>
                <Text className='preview-text'>点击预览</Text>
              </View>
            </View>
          ) : (
            <View className='placeholder' onClick={handleChooseImage}>
              <Text className='placeholder-icon'>📷</Text>
              <Text className='placeholder-text'>点击选择图片</Text>
            </View>
          )}
        </View>

        <View className='actions'>
          <Button
            className='btn btn-secondary'
            onClick={handleChooseImage}
          >
            {imagePath ? '重新选择' : '选择图片'}
          </Button>
          {imagePath && (
            <Button
              className='btn btn-primary'
              onClick={handleRecognize}
              disabled={recognizing}
            >
              {recognizing ? '识别中...' : '开始识别'}
            </Button>
          )}
        </View>

        {recognizedColors.length > 0 && (
          <View className='recognized-section'>
            <Text className='section-title'>识别结果</Text>
            <View className='color-list'>
              {recognizedColors.map((item, index) => (
                <View key={index} className='color-item'>
                  <Text className='color-code'>{item.color}</Text>
                  <Text className='color-amount'>{item.amount}g</Text>
                </View>
              ))}
            </View>
            <Button
              className='btn btn-primary deduct-btn'
              onClick={handleDeduct}
              disabled={loading}
            >
              {loading ? '扣减中...' : '确认扣减库存'}
            </Button>
          </View>
        )}

        {warnings.length > 0 && (
          <View className='warnings-section'>
            <Text className='section-title'>警告信息</Text>
            <View className='warning-list'>
              {warnings.map((warning, index) => (
                <View key={index} className='warning-item'>
                  <Text className='warning-text'>
                    {warning.color}: {warning.message}
                    {warning.original !== undefined && (
                      <Text>（当前：{warning.original}g，需要：{warning.requested}g，剩余：{warning.remaining}g）</Text>
                    )}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}
      </View>
    </View>
  )
}

