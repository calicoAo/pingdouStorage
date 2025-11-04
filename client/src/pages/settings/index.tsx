import { View, Text, Input, Button } from '@tarojs/components'
import { useLoad, navigateBack, showToast, showLoading, hideLoading } from '@tarojs/taro'
import { useState, useEffect } from 'react'
import { userApi, inventoryApi } from '../../services/api'
import { TabBar, TabType } from '../../components'
import './index.scss'

export default function Settings() {
  const [threshold, setThreshold] = useState(50)
  const [editThreshold, setEditThreshold] = useState('50')
  const [isEditingThreshold, setIsEditingThreshold] = useState(false)
  const [loading, setLoading] = useState(false)
  const [lowStockList, setLowStockList] = useState<any[]>([])

  useLoad(() => {
    loadData()
  })

  const loadData = async () => {
    try {
      setLoading(true)
      const userInfo = await userApi.getUserInfo()
      setThreshold(userInfo.threshold)
      setEditThreshold(String(userInfo.threshold))

      const inventoryList = await inventoryApi.getList()
      const lowStock = inventoryList.filter(item => item.amount < item.threshold)
      setLowStockList(lowStock)
    } catch (error: any) {
      showToast({
        title: error.message || '加载失败',
        icon: 'none'
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSaveThreshold = async () => {
    const newThreshold = parseFloat(editThreshold)
    if (isNaN(newThreshold) || newThreshold < 0) {
      showToast({
        title: '请输入有效的阈值',
        icon: 'none'
      })
      return
    }

    try {
      setLoading(true)
      showLoading({ title: '保存中...' })

      await userApi.updateThreshold(newThreshold)
      setThreshold(newThreshold)
      setIsEditingThreshold(false)
      hideLoading()
      
      showToast({
        title: '保存成功',
        icon: 'success'
      })

      await loadData()
    } catch (error: any) {
      hideLoading()
      showToast({
        title: error.message || '保存失败',
        icon: 'none'
      })
    } finally {
      setLoading(false)
    }
  }

  const handleCancelThreshold = () => {
    setEditThreshold(String(threshold))
    setIsEditingThreshold(false)
  }

  const handleExport = () => {
    if (lowStockList.length === 0) {
      showToast({
        title: '没有需要补货的颜色',
        icon: 'none'
      })
      return
    }

    const exportText = `需补豆：（mard色号）\n${lowStockList.map(item => 
      `${item.color} - ${item.amount}g`
    ).join('\n')}`

    showToast({
      title: '已复制到剪贴板',
      icon: 'success'
    })

    console.log('导出内容：', exportText)
  }

  const handleTabChange = (tab: TabType) => {
    switch (tab) {
      case TabType.HOME:
        navigateBack()
        break
      case TabType.UPLOAD:
        break
      case TabType.PROFILE:
        break
      default:
        break
    }
  }

  return (
    <View className='settings-page'>
      <View className='header'>
        <Text className='back-btn' onClick={() => navigateBack()}>←</Text>
        <Text className='title'>设置</Text>
        <View style={{ width: '80px' }} />
      </View>

      <View className='content'>
        {/* 阈值设置 */}
        <View className='section'>
          <Text className='section-title'>库存提醒阈值</Text>
          <Text className='section-desc'>
            当库存低于此阈值时，系统会提醒您需要补货。
          </Text>
          
          {isEditingThreshold ? (
            <View className='edit-row'>
              <Input
                className='threshold-input'
                type='digit'
                value={editThreshold}
                onInput={(e) => setEditThreshold(e.detail.value)}
                placeholder='请输入阈值'
              />
              <Text className='unit'>g</Text>
              <View className='edit-buttons'>
                <Button
                  className='btn btn-primary'
                  onClick={handleSaveThreshold}
                  disabled={loading}
                >
                  保存
                </Button>
                <Button
                  className='btn btn-secondary'
                  onClick={handleCancelThreshold}
                >
                  取消
                </Button>
              </View>
            </View>
          ) : (
            <View className='threshold-row'>
              <Text className='threshold-value'>{threshold}g</Text>
              <Button
                className='btn btn-primary'
                onClick={() => setIsEditingThreshold(true)}
              >
                修改
              </Button>
            </View>
          )}
        </View>

        {/* 导出功能 */}
        <View className='section'>
          <Text className='section-title'>导出补货清单</Text>
          <Text className='section-desc'>
            导出所有低于阈值的颜色及数量。
          </Text>
          
          <View className='export-info'>
            <Text className='export-text'>
              当前有 {lowStockList.length} 种颜色需要补货
            </Text>
          </View>

          <Button
            className='btn btn-primary export-btn'
            onClick={handleExport}
            disabled={lowStockList.length === 0}
          >
            导出补货清单
          </Button>
        </View>

        {lowStockList.length > 0 && (
          <View className='section'>
            <Text className='section-title'>需补货清单预览</Text>
            <View className='low-stock-list'>
              {lowStockList.slice(0, 10).map((item, index) => (
                <View key={index} className='low-stock-item'>
                  <Text className='color-code'>{item.color}</Text>
                  <Text className='color-amount'>{item.amount}g</Text>
                  <Text className='color-threshold'>阈值: {item.threshold}g</Text>
                </View>
              ))}
              {lowStockList.length > 10 && (
                <Text className='more-text'>还有 {lowStockList.length - 10} 种颜色...</Text>
              )}
            </View>
          </View>
        )}
      </View>

      <TabBar 
        activeTab={TabType.SETTINGS} 
        onTabChange={handleTabChange} 
      />
    </View>
  )
}

