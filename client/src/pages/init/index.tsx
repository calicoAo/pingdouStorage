import { View, Text, ScrollView } from '@tarojs/components'
import { useLoad, showToast, navigateBack } from '@tarojs/taro'
import { useMemo, useState } from 'react'
import mardColors from '../../data/mard-colors.json'
import { ColorTile } from '../../components'
import './index.scss'

interface FlatColor { code: string; hex: string; name?: string; series: string; amount: number }

export default function InitInventory() {
  const [items, setItems] = useState<FlatColor[]>([])
  const [threshold, setThreshold] = useState(20)

  useLoad(() => { loadData() })

  const loadData = () => {
    setThreshold(20)

    const mockInventory = new Map<string, number>([
      ['A01', 50],
      ['A02', 15],
      ['B01', 30],
      ['B02', 10],
      ['C01', 25],
      ['H01', 5],
    ])

    const flat: FlatColor[] = []
    Object.entries(mardColors as Record<string, any>).forEach(([series, group]) => {
      Object.entries(group as Record<string, any>).forEach(([code, info]) => {
        flat.push({
          code,
          series,
          hex: String((info as any).hex || 'ffffff'),
          name: (info as any).name,
          amount: mockInventory.get(code) ?? 0
        })
      })
    })
    flat.sort((a, b) => a.series.localeCompare(b.series) || a.code.localeCompare(b.code))
    setItems(flat)
  }

  const grouped = useMemo(() => {
    const map = new Map<string, FlatColor[]>()
    items.forEach(it => {
      if (!map.has(it.series)) map.set(it.series, [])
      map.get(it.series)!.push(it)
    })
    return Array.from(map.entries())
  }, [items])

  const handleUpdate = (code: string, amount: number) => {
    setItems(prev => prev.map(p => (p.code === code ? { ...p, amount } : p)))
    showToast({ title: '已更新（测试模式）', icon: 'success' })
  }

  return (
    <View className='init-page'>
      <View className='header'>
        <Text className='back-btn' onClick={() => navigateBack()}>←</Text>
        <Text className='title'>初始化库存（221色）</Text>
        <Text className='subtitle'>阈值：{threshold}g（可在“设置”修改）</Text>
      </View>
      <ScrollView className='content' scrollY>
        {grouped.map(([series, list]) => (
          <View key={series} className='series'>
            <Text className='series-title'>{series} 系</Text>
            <View className='grid'>
              {list.map(item => (
                <ColorTile
                  key={item.code}
                  code={item.code}
                  hex={item.hex}
                  amount={item.amount}
                  threshold={threshold}
                  onUpdate={handleUpdate}
                />
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  )
}
