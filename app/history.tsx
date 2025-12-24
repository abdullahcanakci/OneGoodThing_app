import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, runOnJS, withSpring } from 'react-native-reanimated';
import thing_service from '@/services/thing_service';
import Thing from '@/model/thing';
import { format, isToday, isYesterday, startOfDay } from 'date-fns';
import { useRouter } from 'expo-router';

export default function HistoryScreen() {
  const { t } = useTranslation()
  const router = useRouter()
  const [entries, setEntries] = useState<Thing[]>([])
  const [showHint, setShowHint] = useState(false)
  const translateY = useSharedValue(0)

  useEffect(() => {
    loadEntries()
    checkFirstTimeHistory()
  }, [])

  const loadEntries = async () => {
    try {
      const allEntries = await thing_service.getAllThings()
      setEntries(allEntries)
    } catch (error) {
      console.error('Failed to load entries:', error)
    }
  }

  const checkFirstTimeHistory = () => {
    // Show 1-time hint: "These stay here." 
    // In a real app, this would be stored in settings/flags
    setShowHint(true)
    setTimeout(() => setShowHint(false), 3000) // Auto disappear
  }

  const formatEntryDate = (timestamp: number) => {
    const date = new Date(timestamp)
    
    if (isToday(date)) {
      return t('history.today')
    } else if (isYesterday(date)) {
      return t('history.yesterday')
    } else {
      const daysDiff = Math.floor((Date.now() - timestamp) / (1000 * 60 * 60 * 24))
      if (daysDiff <= 7) {
        return format(date, 'EEE') // Weekday for items <= 7 days old
      } else {
        return format(date, 'dd MMM') // DD Mon for older items
      }
    }
  }

  const dismissHistory = () => {
    router.back()
  }

  const panGesture = Gesture.Pan()
    .onStart(() => {
      translateY.value = 0
    })
    .onUpdate((event) => {
      if (event.translationY > 0) {
        translateY.value = event.translationY
      }
    })
    .onEnd((event) => {
      if (event.translationY > 100) {
        // Dismiss if pulled down more than 100px
        runOnJS(dismissHistory)()
      } else {
        // Spring back
        translateY.value = withSpring(0)
      }
    })

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }]
    }
  })

  const renderEntry = ({ item }: { item: Thing }) => (
    <TouchableOpacity 
      className='py-4 border-b border-border'
      // Tapping an item: either opens read-only detail OR no-op (README says either is acceptable)
      // For now, implementing no-op (simple approach)
    >
      <View className='flex-row justify-between items-start'>
        <Text className='text-base text-muted flex-1 mr-4'>
          {formatEntryDate(item.createdAt)}
        </Text>
        <Text className='text-base text-text flex-2' numberOfLines={2}>
          "{item.content}"
        </Text>
      </View>
    </TouchableOpacity>
  )

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View className='flex-1 bg-bg' style={animatedStyle}>
        <View className='flex-1 pt-12 px-8'>
          {/* Header */}
          <View className='pb-6'>
            <Text className='text-2xl text-text'>
              {format(new Date(), 'MMMM')}
            </Text>
            {showHint && (
              <Text className='text-base text-muted mt-2'>
                {t('history.hint')}
              </Text>
            )}
          </View>

          {/* Entries List */}
          <FlatList
            data={entries}
            keyExtractor={(item) => item.id}
            renderItem={renderEntry}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 100 }}
          />
        </View>
      </Animated.View>
    </GestureDetector>
  )
}