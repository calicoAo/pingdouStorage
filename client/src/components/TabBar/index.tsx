import { View, Text } from '@tarojs/components'
import { HomeOutlineIcon, PersonOutlineIcon } from '../../assets/images/icons'
import './index.scss'

export enum TabType {
  HOME = 'home',
  UPLOAD = 'upload',
  SETTINGS = 'settings',
  PROFILE = 'profile'
}

interface TabBarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export default function TabBar({ activeTab, onTabChange }: TabBarProps) {
  return (
    <View className='tab-bar'>
      <View 
        className={`tab-item ${activeTab === TabType.HOME ? 'active' : ''}`}
        onClick={() => onTabChange(TabType.HOME)}
      >
        <HomeOutlineIcon />
        <Text className='tab-text'>库存</Text>
      </View>
      <View 
        className={`tab-item ${activeTab === TabType.UPLOAD ? 'active' : ''}`}
        onClick={() => onTabChange(TabType.UPLOAD)}
      >
        <Text className='tab-icon'>📷</Text>
        <Text className='tab-text'>识别</Text>
      </View>
      <View 
        className={`tab-item ${activeTab === TabType.SETTINGS ? 'active' : ''}`}
        onClick={() => onTabChange(TabType.SETTINGS)}
      >
        <Text className='tab-icon'>⚙️</Text>
        <Text className='tab-text'>设置</Text>
      </View>
      <View 
        className={`tab-item ${activeTab === TabType.PROFILE ? 'active' : ''}`}
        onClick={() => onTabChange(TabType.PROFILE)}
      >
        <PersonOutlineIcon />
        <Text className='tab-text'>我的</Text>
      </View>
    </View>
  )
} 