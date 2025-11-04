import { View, Text } from '@tarojs/components'
import './index.scss'

interface ProfileHeaderProps {
  username: string
}

export default function ProfileHeader({ username }: ProfileHeaderProps) {
  return (
    <View className='profile-header'>
      <View className='avatar-container'>
        <Text className='avatar-text'>头像</Text>
      </View>
      <Text className='username'>{username}</Text>
    </View>
  )
} 