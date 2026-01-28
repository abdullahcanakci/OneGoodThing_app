import syncDatabase from '@/services/sync_service';
import { useProductStore } from '@/stores/productStore';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';
import Animated, { Easing, FadeInDown } from 'react-native-reanimated';

export default function CloseScreen() {
  const { t } = useTranslation()
  const router = useRouter()
  const { isEnabled } = useProductStore()

  const handleClose = () => {
    router.replace('/landing')
  }

  useEffect(() => {
    if (isEnabled) {
      syncDatabase()
    }
  }, [])

  return (
    <View className="flex-1 flex-col items-start justify-between p-8">
      <View></View>

      <View className='h-1/3 justify-center '>
        <Animated.View entering={FadeInDown.delay(100).easing(Easing.ease)}>
          <Text className='text-2xl text-text'>{t('close.noted')}</Text>
        </Animated.View>
        <Animated.View entering={FadeInDown.delay(600).easing(Easing.ease)}>
          <Text className='text-xl text-muted'>{t('close.enough')}</Text>
        </Animated.View>
      </View>
      <View className='w-full flex-row justify-end'>
        <TouchableOpacity onPress={handleClose}>
          <Text className='text-accent text-xl'>
            {t('actions.close')}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}