import { View, Text, Input, Button } from '@tarojs/components'
import { useState, useEffect } from 'react'
import './index.scss'

interface EditModalProps {
  visible: boolean
  code: string
  hex: string
  currentAmount: number
  onClose: () => void
  onSave: (amount: number) => void
}

export default function EditModal({ visible, code, hex, currentAmount, onClose, onSave }: EditModalProps) {
  const [value, setValue] = useState(String(currentAmount))

  useEffect(() => {
    if (visible) {
      setValue(String(currentAmount))
    }
  }, [visible, currentAmount])

  const handleSave = () => {
    const amount = Math.max(0, parseFloat(value) || 0)
    onSave(amount)
    onClose()
  }

  if (!visible) return null

  return (
    <View className='edit-modal-overlay' onClick={onClose}>
      <View className='edit-modal-content' onClick={(e) => e.stopPropagation()}>
        <View className='modal-header'>
          <Text className='modal-title'>编辑库存</Text>
          <Text className='close-btn' onClick={onClose}>✖</Text>
        </View>
        
        <View className='modal-body'>
          <View className='color-preview' style={{ backgroundColor: `#${hex.replace('#','')}` }}>
            <Text className='color-code'>{code}</Text>
          </View>
          
          <View className='input-group'>
            <Text className='label'>库存数量（g）</Text>
            <Input
              className='amount-input'
              type='digit'
              value={value}
              onInput={(e) => setValue(e.detail.value)}
              placeholder='请输入数量'
              focus={visible}
            />
          </View>
        </View>

        <View className='modal-footer'>
          <Button className='btn btn-cancel' onClick={onClose}>取消</Button>
          <Button className='btn btn-save' onClick={handleSave}>保存</Button>
        </View>
      </View>
    </View>
  )
}

