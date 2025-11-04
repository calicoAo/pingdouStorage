import { View, Text } from '@tarojs/components'
import { useState, useMemo } from 'react'
import EditModal from '../EditModal'
import './index.scss'

interface ColorTileProps {
  code: string
  hex: string
  amount: number
  threshold?: number
  onUpdate?: (code: string, amount: number) => void
}

export default function ColorTile({ code, hex, amount, threshold = 20, onUpdate }: ColorTileProps) {
  const [showModal, setShowModal] = useState(false)
  const isLow = (amount ?? 0) < threshold

  const hexColor = useMemo(() => `#${String(hex || '').replace('#','')}`,[hex])
  const percent = useMemo(() => {
    const v = Math.max(0, Math.min(1000, Number(amount) || 0))
    return Math.round((v / 1000) * 100)
  }, [amount])
  const isZero = (amount ?? 0) <= 0

  const handleSave = (newAmount: number) => {
    onUpdate?.(code, newAmount)
  }

  return (
    <>
      <View className={`color-tile ${isLow ? 'low' : ''}`}> 
        <View 
          className='swatch'
          style={{ backgroundColor: hexColor, borderColor: hexColor }}
          onClick={() => setShowModal(true)}
        >
          {isZero ? (
            <View className='zero-overlay' />
          ) : (
            <View className='empty-cover' style={{ width: `${100 - percent}%` }} />
          )}
          <Text className='label code'>{code}</Text>
          <Text className='label amount'>{(amount ?? 0)}g</Text>
        </View>
      </View>

      <EditModal
        visible={showModal}
        code={code}
        hex={hex}
        currentAmount={amount}
        onClose={() => setShowModal(false)}
        onSave={handleSave}
      />
    </>
  )
}
