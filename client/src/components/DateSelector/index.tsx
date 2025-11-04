import { View, Text } from '@tarojs/components'
import './index.scss'

interface DateItem {
  dateRange: string;
  price: number;
  dayOfWeek: string;
  isSelected?: boolean;
}

interface DateSelectorProps {
  title?: string;
  dates: DateItem[];
  onSelect: (index: number) => void;
  selectedIndex?: number;
}

export default function DateSelector({ 
  title = '选择团期', 
  dates, 
  onSelect,
  selectedIndex
}: DateSelectorProps) {
  return (
    <View className='date-selector'>
      <Text className='selector-title'>{title}</Text>
      <View className='date-list'>
        {dates.map((date, index) => (
          <View 
            key={index}
            className={`date-item ${selectedIndex === index ? 'selected' : ''}`}
            onClick={() => onSelect(index)}
          >
            <Text className='date-day'>{date.dayOfWeek}</Text>
            <Text className='date-range'>{date.dateRange}</Text>
            <Text className='date-price'>¥ {date.price}</Text>
          </View>
        ))}
      </View>
    </View>
  )
} 