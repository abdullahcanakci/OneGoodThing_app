import useTodaysThing from '@/hooks/useHasThingToday';
import { Link, useRouter } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';
import DotCluster from '@/components/DotCluster';
import Animated, { Easing, FadeIn } from 'react-native-reanimated';
import useCreateThing from '@/hooks/useCreateThing';
import { useThingStore } from '@/stores/thingStore';


export default function Landing() {
  const { t } = useTranslation()
  const thingStore = useThingStore()
  const todaysThing = useTodaysThing()
  const router = useRouter();
  const { saveThing } = useCreateThing()


  const handleSkip = async () => {
    await saveThing('')
    router.replace('/close')
  };


  return (
    <View className="flex-1 flex-col items-start justify-between p-8">

      <View>
        {
          thingStore.things.length > 0 &&
          <Link href="/history">
            <View className="w-full mx-auto">
              <DotCluster />
            </View>
          </Link>
        }
      </View>

      <View className='h-1/3 justify-center'>
        <Animated.View entering={FadeIn.delay(100).easing(Easing.ease)}>
          <Text className='text-2xl text-text'>{t('landing.today')}</Text>
        </Animated.View>
        <Animated.View entering={FadeIn.delay(600).easing(Easing.ease)}>
          <Text className='text-xl text-muted'>{
            todaysThing
              ? t('noted')
              : t('landing.cta')
          }</Text>
        </Animated.View>
      </View>

      <View className='w-full flex-row justify-between items-center'>
        <View>
          {!todaysThing && (
            <TouchableOpacity onPress={handleSkip}>
              <Text className='text-muted text-base'>
                {t('actions.skip')}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        <View className='flex-row space-x-4'>
          <Animated.View entering={FadeIn.delay(100).easing(Easing.ease)}>

            <Link href="/write" asChild>
              <TouchableOpacity>
                <Text className='text-accent text-xl'>
                  {
                    todaysThing
                      ? t('actions.write-anyway')
                      : t('actions.write-it')
                  }
                </Text>
              </TouchableOpacity>
            </Link>
          </Animated.View>
        </View>
      </View>
    </View >
  );
}