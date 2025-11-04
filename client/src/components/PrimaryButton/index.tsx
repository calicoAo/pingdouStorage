import { View, Text } from '@tarojs/components'
import './index.scss'

interface PrimaryButtonProps {
  text?: string;
  onClick?: () => void;
  className?: string;
}

const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  text = '',
  onClick,
  className = ''
}) => {
  return (
    <View className={`primary-button ${className}`} onClick={onClick}>
      <Text className="primary-text">
        {text}
      </Text>
    </View>
  )
}

export default PrimaryButton 