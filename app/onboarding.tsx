import { setFlag } from '@/stores/flagStore';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const { t } = useTranslation()
  const router = useRouter()

  const onPress = () => {
    setFlag('onboardingCompleted', true)
    router.replace('/write')
  }

  return (
    <View className="flex-1 flex-col items-start justify-between p-8">

      <View></View>


      <View className='h-1/3 justify-center'>
        <Text className='text-3xl'>{t('onboarding.line1')}</Text>
        <Text className='text-2xl'>{t('onboarding.line2')}</Text>
        <Text className='text-lg'>{t('onboarding.line3')}</Text>
        <Text className='text-sm'>{t('onboarding.line4')}</Text>
      </View>

      

      <View className='w-full flex-row justify-end'>
          <TouchableOpacity onPress={onPress} >
            <Text className='text-accent text-xl'>
              {t('actions.write-it')}
            </Text>
          </TouchableOpacity>
      </View>
    </View>
  );
}