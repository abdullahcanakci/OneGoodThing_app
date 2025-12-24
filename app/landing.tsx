import useHasThingToday from '@/hooks/useHasThingToday';
import { Link, useRouter } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';
import DotCluster from '@/components/DotCluster';

export default function Landing() {
  const { t } = useTranslation()
  const hasThingCreatedToday = useHasThingToday();
  const router = useRouter();

  const handleSkip = () => {
    // Skip behavior: closes app screen / returns to idle state. No tracking, no message.
    // For mobile, we can't actually "close" the app, so we'll return to home screen or minimize
    // This would typically use BackHandler.exitApp() on Android, but for now we'll just stay put
  };

  const handleClose = () => {
    // When user already wrote today, Close button should return to Landing (refresh)
    router.replace('/landing');
  };

  return (
    <View className="flex-1 flex-col items-start justify-between p-8">
      {/* Dot Cluster at very top */}
      <View className="w-full pt-4">
        <DotCluster />
      </View>

      <View className='h-1/3 justify-center'>
        {
          hasThingCreatedToday ? (
            <Text className='text-3xl text-text'>{t('landing.already_created')}</Text>
          ) : (
            <>
              <Text className='text-3xl text-text'>{t('landing.today')}</Text>
              <Text className='text-2xl text-muted'>{t('landing.cta')}</Text>
            </>
          )
        }
      </View>

      <View className='w-full flex-row justify-between items-center'>
        {!hasThingCreatedToday && (
          <TouchableOpacity onPress={handleSkip}>
            <Text className='text-muted text-base'>
              {t('actions.skip')}
            </Text>
          </TouchableOpacity>
        )}

        <View className='flex-row space-x-4'>
          {hasThingCreatedToday ? (
            <TouchableOpacity onPress={handleClose}>
              <Text className='text-accent text-xl'>
                {t('actions.close')}
              </Text>
            </TouchableOpacity>
          ) : (
            <Link href="/write" asChild>
              <TouchableOpacity>
                <Text className='text-accent text-xl'>
                  {t('actions.write-it')}
                </Text>
              </TouchableOpacity>
            </Link>
          )}
        </View>
      </View>
    </View>
  );
}