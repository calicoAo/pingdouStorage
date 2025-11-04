import { View } from '@tarojs/components'

// Status Bar Icons
export const SignalIcon = () => (
  <View className='icon-wrapper'>
    <svg width="18" height="12" viewBox="0 0 18 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1 8.5H3V11.5H1V8.5ZM5.5 6H7.5V11.5H5.5V6ZM10 3.5H12V11.5H10V3.5ZM14.5 1H16.5V11.5H14.5V1Z" fill="black"/>
    </svg>
  </View>
)

export const WifiIcon = () => (
  <View className='icon-wrapper'>
    <svg width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" clipRule="evenodd" d="M9.00039 2.7179C11.6424 2.7179 14.0907 3.8779 15.7157 5.8379L17.1004 4.4519C15.1034 2.0519 12.1914 0.596901 9.00039 0.596901C5.80939 0.596901 2.89837 2.0519 0.900391 4.4519L2.28539 5.8379C3.91039 3.8779 6.35839 2.7179 9.00039 2.7179Z" fill="black"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M9.00039 6.96191C10.6064 6.96191 12.0704 7.65191 13.0704 8.75191L14.4424 7.37891C13.0704 5.89891 11.1134 4.96191 9.00039 4.96191C6.88739 4.96191 4.93039 5.89891 3.55839 7.37891L4.93039 8.75191C5.93039 7.65191 7.39439 6.96191 9.00039 6.96191Z" fill="black"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M9.00039 11.0649C9.65639 11.0649 10.2234 11.3949 10.5654 11.8849L9.00039 13.4479L7.43539 11.8849C7.77739 11.3949 8.34439 11.0649 9.00039 11.0649Z" fill="black"/>
    </svg>
  </View>
)

export const BatteryIcon = () => (
  <View className='icon-wrapper'>
    <svg width="28" height="14" viewBox="0 0 28 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect opacity="0.35" x="1" y="1" width="23" height="12" rx="3" stroke="black"/>
      <path opacity="0.4" d="M25 5V9C25.8047 8.66122 26.3333 7.87313 26.3333 7C26.3333 6.12687 25.8047 5.33878 25 5Z" fill="black"/>
      <rect x="2.5" y="2.5" width="20" height="9" rx="1.5" fill="black"/>
    </svg>
  </View>
)

// Navigation Icons
export const BackIcon = () => (
  <View className='icon-wrapper'>
    <svg width="10" height="16" viewBox="0 0 10 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9 1L1 8L9 15" stroke="#191919" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </View>
)

export const HomeIcon = () => (
  <View className='icon-wrapper'>
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="11" cy="11" r="9" stroke="black" strokeWidth="2"/>
      <circle cx="11" cy="11" r="4" fill="black"/>
    </svg>
  </View>
)

export const ShareIcon = () => (
  <View className='icon-wrapper'>
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="5" cy="11" r="3" fill="#191919"/>
      <circle cx="16" cy="5" r="3" fill="#191919"/>
      <circle cx="16" cy="17" r="3" fill="#191919"/>
    </svg>
  </View>
)

// Tab Bar Icons
export const HomeOutlineIcon = () => (
  <View className='icon-wrapper'>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 19H9V13H15V19H18V10L12 5.5L6 10V19ZM4 21V9L12 3L20 9V21H13V15H11V21H4Z" fill="currentColor"/>
    </svg>
  </View>
)

export const PersonOutlineIcon = () => (
  <View className='icon-wrapper'>
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 16C14.5333 16 13.2778 15.4778 12.2333 14.4333C11.1889 13.3889 10.6667 12.1333 10.6667 10.6667C10.6667 9.20001 11.1889 7.94445 12.2333 6.90001C13.2778 5.85557 14.5333 5.33334 16 5.33334C17.4667 5.33334 18.7222 5.85557 19.7667 6.90001C20.8111 7.94445 21.3333 9.20001 21.3333 10.6667C21.3333 12.1333 20.8111 13.3889 19.7667 14.4333C18.7222 15.4778 17.4667 16 16 16ZM5.33334 26.6667V22.9333C5.33334 22.1778 5.52801 21.4836 5.91734 20.8507C6.30668 20.2178 6.82312 19.7342 7.46668 19.4C8.84445 18.7111 10.2445 18.1947 11.6667 17.8507C13.0889 17.5067 14.5333 17.3342 16 17.3333C17.4667 17.3325 18.9111 17.5049 20.3333 17.8507C21.7556 18.1965 23.1556 18.7129 24.5333 19.4C25.1778 19.7333 25.6947 20.2169 26.084 20.8507C26.4733 21.4845 26.6676 22.1787 26.6667 22.9333V26.6667H5.33334ZM8.00001 24H24V22.9333C24 22.6889 23.9391 22.4667 23.8173 22.2667C23.6956 22.0667 23.5342 21.9111 23.3333 21.8C22.1333 21.2 20.9222 20.7502 19.7 20.4507C18.4778 20.1511 17.2445 20.0009 16 20C14.7556 19.9991 13.5222 20.1493 12.3 20.4507C11.0778 20.752 9.86668 21.2018 8.66668 21.8C8.46668 21.9111 8.30534 22.0667 8.18268 22.2667C8.06001 22.4667 7.99912 22.6889 8.00001 22.9333V24ZM16 13.3333C16.7333 13.3333 17.3613 13.0725 17.884 12.5507C18.4067 12.0289 18.6676 11.4009 18.6667 10.6667C18.6658 9.93245 18.4049 9.3049 17.884 8.78401C17.3631 8.26312 16.7351 8.00179 16 8.00001C15.2649 7.99823 14.6373 8.25957 14.1173 8.78401C13.5973 9.30845 13.336 9.93601 13.3333 10.6667C13.3307 11.3973 13.592 12.0253 14.1173 12.5507C14.6427 13.076 15.2702 13.3369 16 13.3333Z" fill="#515151"/>
    </svg>
  </View>
) 