import useTodaysThing from '@/hooks/useHasThingToday';
import { Link, useRouter } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';
import DotCluster from '@/components/DotCluster';
import Animated, { Easing, FadeIn, FadeInDown } from 'react-native-reanimated';
import useCreateThing from '@/hooks/useCreateThing';
import Feather from '@expo/vector-icons/Feather';


export default function Landing() {
  const { t } = useTranslation()
  const todaysThing = useTodaysThing()
  const router = useRouter();
  const { saveThing } = useCreateThing()


  const handleSkip = async () => {
    await saveThing('')
    router.replace('/close')
  };


  return (
    <View className="flex-1 flex-col items-start justify-between p-8">
      <View className="w-full border-2 flex-row justify-between items-center">
        <View className='w-12 h-12 shrink-0'></View>
        <DotCluster />
        <Link href="/settings">
          <View className='w-12 h-12 shrink-0 flex-row justify-center items-center text-muted opacity-50'>
            <Animated.View entering={FadeIn.delay(500).easing(Easing.sin)} >
              <Feather name="menu" size={24} color="#1c1c1c99" />
            </Animated.View>
          </View>
        </Link>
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
    </View>
  );
}