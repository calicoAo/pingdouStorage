import { View, ScrollView, Input, Text } from '@tarojs/components'
import { useLoad, navigateTo, showToast, navigateBack } from '@tarojs/taro'
import { useMemo, useState } from 'react'
import mardColors from '../../data/mard-colors.json'
import { ColorTile, TabBar, TabType } from '../../components'
import './index.scss'

interface FlatColor { code: string; hex: string; name?: string; series: string; amount: number }

export default function Home() {
  const [items, setItems] = useState<FlatColor[]>([])
  const [searchText, setSearchText] = useState('')
  const [loading, setLoading] = useState(false)
  const [threshold, setThreshold] = useState(20)
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})

  useLoad(() => {
    loadData()
  })

  const loadData = () => {
    try {
      setLoading(true)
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

      const initCollapsed: Record<string, boolean> = {}
      Object.keys(mardColors as Record<string, any>).forEach(s => { initCollapsed[s] = false })
      setCollapsed(initCollapsed)
    } catch (error: any) {
      showToast({ title: error.message || '加载失败', icon: 'none' })
    } finally {
      setLoading(false)
    }
  }

  const filtered = useMemo(() => {
    if (!searchText.trim()) return items
    const q = searchText.trim().toLowerCase()
    return items.filter(i => i.code.toLowerCase().includes(q) || (i.name || '').toLowerCase().includes(q))
  }, [items, searchText])

  const grouped = useMemo(() => {
    const map = new Map<string, FlatColor[]>()
    filtered.forEach(it => {
      if (!map.has(it.series)) map.set(it.series, [])
      map.get(it.series)!.push(it)
    })
    return Array.from(map.entries())
  }, [filtered])

  const lowStockCount = useMemo(() => filtered.filter(i => (i.amount ?? 0) < threshold).length, [filtered, threshold])

  const handleUpdate = (code: string, amount: number) => {
    setItems(prev => prev.map(p => (p.code === code ? { ...p, amount } : p)))
    showToast({ title: '已更新（测试）', icon: 'success' })
  }

  const toggleSeries = (series: string) => {
    setCollapsed(prev => ({ ...prev, [series]: !prev[series] }))
  }

  const handleTabChange = (tab: TabType) => {
    switch (tab) {
      case TabType.UPLOAD:
        navigateTo({ url: '/pages/upload/index' })
        break
      case TabType.SETTINGS:
        navigateTo({ url: '/pages/settings/index' })
        break
      case TabType.PROFILE:
        navigateTo({ url: '/pages/profile/index' })
        break
      default:
        break
    }
  }

  return (
    <View className='home-page'>
      <View className='header'>
        <Text className='back-btn' onClick={() => navigateBack()}>←</Text>
        <Text className='title'>拼豆库存</Text>
        <View className='init-btn' onClick={() => navigateTo({ url: '/pages/import/index' })}>
          <Text>初始化库存</Text>
        </View>
      </View>

      <View className='search-bar'>
        <Input
          className='search-input'
          placeholder='搜索色号/名称...'
          value={searchText}
          onInput={(e) => setSearchText(e.detail.value)}
        />
      </View>

      {lowStockCount > 0 && (
        <View className='low-stock-alert'>
          <Text className='alert-text'>有 {lowStockCount} 种颜色低于阈值（{threshold}g）</Text>
        </View>
      )}

      <ScrollView className='inventory-list' scrollY>
        {loading ? (
          <View className='loading'>
            <Text>加载中...</Text>
          </View>
        ) : grouped.length === 0 ? (
          <View className='empty'>
            <Text>未匹配到颜色</Text>
          </View>
        ) : (
          grouped.map(([series, list]) => (
            <View key={series} className='series'>
              <View className='series-title' onClick={() => toggleSeries(series)}>
                <Text>{series} 系</Text>
                <Text className='toggle'>{collapsed[series] ? '＋' : '－'}</Text>
              </View>
              {!collapsed[series] && (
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
              )}
            </View>
          ))
        )}
      </ScrollView>

      <TabBar 
        activeTab={TabType.HOME} 
        onTabChange={handleTabChange} 
      />
    </View>
  )
}
