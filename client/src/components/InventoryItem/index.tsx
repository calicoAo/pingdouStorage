import { View, Text, Input } from '@tarojs/components'
import { useState } from 'react'
import { InventoryItem as InventoryItemType } from '../../types'
import './index.scss'

interface InventoryItemProps {
  item: InventoryItemType;
  colorMap?: Record<string, { hex: string; name?: string }>;
  onUpdate?: (color: string, amount: number) => void;
  onEdit?: (color: string) => void;
}

export default function InventoryItem({ item, colorMap, onUpdate, onEdit }: InventoryItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editAmount, setEditAmount] = useState(String(item.amount))

  const isLowStock = item.amount < item.threshold
  const colorInfo = colorMap?.[item.color] || { hex: '#cccccc', name: '' }

  const handleSave = () => {
    const amount = parseFloat(editAmount) || 0
    if (onUpdate) {
      onUpdate(item.color, amount)
    }
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditAmount(String(item.amount))
    setIsEditing(false)
  }

  return (
    <View className={`inventory-item ${isLowStock ? 'low-stock' : ''}`}>
      <View 
        className='color-block'
        style={{ backgroundColor: colorInfo.hex }}
        onClick={() => onEdit?.(item.color)}
      />
      <View className='item-info'>
        <View className='color-code-row'>
          <Text className='color-code'>{item.color}</Text>
          {isLowStock && (
            <View className='low-stock-tag'>
              <Text className='tag-text'>需补豆</Text>
            </View>
          )}
        </View>
        {colorInfo.name && (
          <Text className='color-name'>{colorInfo.name}</Text>
        )}
        {isEditing ? (
          <View className='edit-row'>
            <Input
              className='amount-input'
              type='digit'
              value={editAmount}
              onInput={(e) => setEditAmount(e.detail.value)}
            />
            <Text className='unit'>g</Text>
            <View className='edit-buttons'>
              <Text className='edit-btn save' onClick={handleSave}>保存</Text>
              <Text className='edit-btn cancel' onClick={handleCancel}>取消</Text>
            </View>
          </View>
        ) : (
          <View className='amount-row'>
            <Text className={`amount ${isLowStock ? 'low' : ''}`}>{item.amount}</Text>
            <Text className='unit'>g</Text>
            <Text className='threshold'>阈值: {item.threshold}g</Text>
          </View>
        )}
      </View>
      {!isEditing && (
        <View className='action-btn' onClick={() => setIsEditing(true)}>
          <Text>编辑</Text>
        </View>
      )}
    </View>
  )
}

