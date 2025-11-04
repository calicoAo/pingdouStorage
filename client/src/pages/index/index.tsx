import { View, Image, Button } from '@tarojs/components'
import { useLoad, navigateTo } from '@tarojs/taro'
import { logoWhite, textLogoWhite } from '../../assets'
import './index.scss'

export default function Index() {
  useLoad(() => {
    console.log('Page loaded.')
  })

  const handleStartJourney = () => {
    navigateTo({
      url: '/pages/home/index'
    })
  }

  return (
    <View className='index'>
      <View className='hero-container'>
        <View className='logo-container'>
          <Image className='main-logo' src={logoWhite} mode='aspectFit' />
          <Image className='text-logo' src={textLogoWhite} mode='aspectFit' />
        </View>
        <Button className='start-button' onClick={handleStartJourney}>Start Your Journey</Button>
      </View>
    </View>
  )
}
