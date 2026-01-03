import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, SectionList, Text, TouchableOpacity, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, FadeIn, Easing } from 'react-native-reanimated';
import Thing from '@/model/thing';
import { format, isThisYear, isToday, isYesterday } from 'date-fns';
import { Link, useRouter } from 'expo-router';
import { useThingStore } from '@/stores/thingStore';
import Feather from '@expo/vector-icons/Feather'

import { setFlag, useFlag } from '@/stores/flagStore';

export default function HistoryScreen() {
  const { t } = useTranslation()
  const router = useRouter()
  const translateY = useSharedValue(0)
  const thingStore = useThingStore()
  const hintShown = useFlag('historyHintShown')
  const [showHint, setShowHint] = useState(!hintShown)



  useEffect(() => {
    checkFirstTimeHistory()
  }, [])

  const things = useMemo(() => {
    const result = new Map<string, Thing[]>()

    thingStore.things.forEach(thing => {
      const date = new Date(thing.createdAt)
      const key = isThisYear(date)
        ? format(date, 'MMMM')
        : format(date, 'MMMM, yyyy')

      if (!result.has(key)) {
        result.set(key, [])
      }

      result.get(key)!.push(thing)
    });

    return Array.from(result.entries()).map(([title, data]) => ({ title, data }))

  }, [thingStore.things])


  const checkFirstTimeHistory = async () => {
    if (!hintShown) {
      await setFlag('historyHintShown', true)
    }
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


  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }]
    }
  })

  const listSeparator = () => {
    return <View className='h-px bg-border' />
  }

  const renderSectionTitle = ({ section: { title } }) => {
    return <Text className='text-lg font-family-poppins-medium text-muted mt-8'>{title}</Text>
  }

  const renderListFooter = () => {
    return (thingStore.things.length > 0 &&
      (
        <View>
          <Animated.View entering={FadeIn.duration(500).easing(Easing.sin)}>
            <Text className='text-muted text-lg font-family-poppins-medium mt-4'>{t('history.beginning')}</Text>
          </Animated.View>
        </View>
      )
    )
  }

  const renderEntry = ({ item }: { item: Thing }) => (
    <Animated.View entering={FadeIn.duration(500).easing(Easing.sin)}>
      <View className='flex-row py-4 justify-start'>
        <Text className='text-base text-muted w-1/5 shrink-0'>
          {formatEntryDate(item.createdAt)}
        </Text>
        <Text className='text-base text-text w-f '>
          {item.content}
        </Text>
      </View>
    </Animated.View>
  )

  return (
    <View className='flex-1 justify-between px-8'>
      <View className='flex-row justify-end'>
        <TouchableOpacity  >
          <Link href='/settings' >
            <View className='p-2'>
              <Feather name='menu' size={18} />
            </View>
          </Link>
        </TouchableOpacity>
      </View>
      {
        showHint &&
        <View className='w-full h-1/2 flex  justify-center items-center'>
          <Text className='text-base text-muted mt-2'>
            {t('history.hint')}
          </Text>
        </View>
      }

      <SectionList
        sections={things}
        keyExtractor={(item) => item.id}
        renderItem={renderEntry}
        renderSectionHeader={renderSectionTitle}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        ItemSeparatorComponent={listSeparator}
        ListFooterComponent={renderListFooter}
      />
    </View>

  )
}