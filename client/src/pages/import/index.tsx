import { View, Text, Textarea, Button } from '@tarojs/components'
import { useLoad, navigateBack, showToast, showLoading, hideLoading } from '@tarojs/taro'
import { useState } from 'react'
import { inventoryApi } from '../../services/api'
import { PrimaryButton } from '../../components'
import './index.scss'

export default function Import() {
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)

  useLoad(() => {
    console.log('Import page loaded.')
  })

  const handleImport = async () => {
    if (!text.trim()) {
      showToast({
        title: '请输入库存文本',
        icon: 'none'
      })
      return
    }

    try {
      setLoading(true)
      showLoading({ title: '解析中...' })

      const result = await inventoryApi.init(text.trim())
      
      hideLoading()
      showToast({
        title: `成功导入 ${result.count} 条库存`,
        icon: 'success',
        duration: 2000
      })

      setTimeout(() => {
        navigateBack()
      }, 2000)
    } catch (error: any) {
      hideLoading()
      showToast({
        title: error.message || '导入失败',
        icon: 'none',
        duration: 3000
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <View className='import-page'>
      <View className='header'>
        <Text className='back-btn' onClick={() => navigateBack()}>←</Text>
        <Text className='title'>导入库存</Text>
        <View style={{ width: '80px' }} />
      </View>

      <View className='content'>
        <View className='section'>
          <Text className='section-title'>文本输入</Text>
          <Text className='section-desc'>
            请输入库存描述文本，系统会自动解析色号和数量。
          </Text>
          <Text className='section-desc'>
            示例：从h1-h5各500g，e1-e4各100g，e11为500g；除h1、e1外其余各100g。
          </Text>
        </View>

        <View className='input-section'>
          <Textarea
            className='textarea'
            placeholder='请输入库存文本描述...'
            value={text}
            onInput={(e) => setText(e.detail.value)}
            maxlength={2000}
            autoHeight
          />
        </View>

        <View className='tips'>
          <Text className='tips-title'>提示：</Text>
          <Text className='tips-text'>• 支持范围描述，如 "h1-h5各500g"</Text>
          <Text className='tips-text'>• 支持排除描述，如 "除h1、e1外其余各100g"</Text>
          <Text className='tips-text'>• 支持单独指定，如 "e11为500g"</Text>
        </View>
      </View>

      <View className='footer'>
        <Button
          className='import-btn'
          onClick={handleImport}
          disabled={loading || !text.trim()}
        >
          {loading ? '导入中...' : '确认导入'}
        </Button>
      </View>
    </View>
  )
}

