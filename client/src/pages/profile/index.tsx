import { View, Text, Button } from '@tarojs/components'
import { useLoad, navigateBack, navigateTo } from '@tarojs/taro'
import { useState, useEffect } from 'react'
import { userApi } from '../../services/api'
import { UserInfo } from '../../types'
import { TabBar, TabType } from '../../components'
import { showToast } from '@tarojs/taro'
import './index.scss'

export default function Profile() {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null)
  const [loading, setLoading] = useState(false)

  useLoad(() => {
    loadUserInfo()
  })

  const loadUserInfo = async () => {
    try {
      setLoading(true)
      const info = await userApi.getUserInfo()
      setUserInfo(info)
    } catch (error: any) {
      showToast({
        title: error.message || '获取用户信息失败',
        icon: 'none'
      })
    } finally {
      setLoading(false)
    }
  }

  const handleTabChange = (tab: TabType) => {
    switch (tab) {
      case TabType.HOME:
        navigateBack()
        break
      case TabType.UPLOAD:
        navigateTo({ url: '/pages/upload/index' })
        break
      case TabType.SETTINGS:
        navigateTo({ url: '/pages/settings/index' })
        break
      default:
        break
    }
  }

  return (
    <View className='profile-page'>
      <View className='header'>
        <Text className='back-btn' onClick={() => navigateBack()}>←</Text>
        <Text className='title'>我的</Text>
        <View style={{ width: '80px' }} />
      </View>

      <View className='content'>
        {loading ? (
          <View className='loading'>
            <Text>加载中...</Text>
          </View>
        ) : userInfo ? (
          <View className='user-section'>
            <View className='user-info'>
              <Text className='user-label'>用户ID</Text>
              <Text className='user-value'>{userInfo.id}</Text>
            </View>
            {userInfo.nickname && (
              <View className='user-info'>
                <Text className='user-label'>昵称</Text>
                <Text className='user-value'>{userInfo.nickname}</Text>
              </View>
            )}
            <View className='user-info'>
              <Text className='user-label'>库存阈值</Text>
              <Text className='user-value'>{userInfo.threshold}g</Text>
            </View>
            <Button
              className='settings-btn'
              onClick={() => navigateTo({ url: '/pages/settings/index' })}
            >
              前往设置
            </Button>
          </View>
        ) : (
          <View className='empty'>
            <Text>未获取到用户信息</Text>
          </View>
        )}
      </View>

      <TabBar 
        activeTab={TabType.PROFILE} 
        onTabChange={handleTabChange} 
      />
    </View>
  )
}

