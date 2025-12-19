import useHasThingToday from '@/hooks/useHasThingToday';
import { Link } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';

export default function Landing() {
  const { t } = useTranslation()
  const hasThingCreatedToday = useHasThingToday();

  return (
    <View className="flex-1 flex-col itens-start justify-between p-8">
      <View></View>

      <View className='h-1/3 justify-center'>
      {
        hasThingCreatedToday ?
          <Text className='text-3xl text-text'>{t('landing.already_created')}</Text>
        :
        <>
          <Text className='text-3xl text-text'>{t('landing.today')}</Text>
          <Text className='text-2xl text-muted'>{t('landing.cta')}</Text>
        </>
      }
      
      
      </View>
      <View className='w-full flex-row justify-end'>
        <Link href="/write" asChild>
          <TouchableOpacity >
            <Text className='text-accent text-xl'>
              {t('actions.write-it')}
            </Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}