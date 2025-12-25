import usePaywall from '@/hooks/usePaywall';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View, Alert } from 'react-native';
import Animated, { Easing, FadeInDown } from 'react-native-reanimated';

export default function PaywallScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const {setPaywall} = usePaywall()

  const handlePurchase = async () => {
    try {
      // TODO: Implement IAP logic
      // For now, show placeholder alert
      Alert.alert(
        t('paywall.purchase_success_title'),
        t('paywall.purchase_success'),
        [
          {
            text: 'OK',
            onPress: () => router.replace('/landing')
          }
        ]
      );
    } catch (error) {
      console.error('Purchase failed:', error);
      // Handle purchase failure silently as per README
      router.replace('/landing');
    }
  };

  const handleNotNow = async () => {
    await setPaywall()
    router.replace('/landing');
  };

  return (
    <View className="flex-1 flex-col items-start justify-between p-8">
      <View></View>

      <View className='h-1/2 justify-center'>
        <Animated.View entering={FadeInDown.delay(100).easing(Easing.ease)}>
          <Text className='text-3xl text-text mb-6'>
            {t('paywall.headline')}
          </Text>
        </Animated.View>
        
        <Animated.View entering={FadeInDown.delay(300).easing(Easing.ease)}>
          <Text className='text-xl text-muted mb-2'>
            {t('paywall.body_line1')}
          </Text>
          <Text className='text-xl text-muted mb-4'>
            {t('paywall.body_line2')}
          </Text>
          <Text className='text-xl text-muted mb-2'>
            {t('paywall.body_line3')}
          </Text>
          <Text className='text-xl text-muted'>
            {t('paywall.body_line4')}
          </Text>
        </Animated.View>
      </View>
      
      <View className='w-full'>
        <Animated.View entering={FadeInDown.delay(600).easing(Easing.ease)}>
          <TouchableOpacity 
            onPress={handlePurchase}
            className='bg-accent rounded-ogt p-4 mb-4'
          >
            <Text className='text-white text-center text-xl font-medium'>
              {t('paywall.primary_action')}
            </Text>
          </TouchableOpacity>
        </Animated.View>
        
        <Animated.View entering={FadeInDown.delay(700).easing(Easing.ease)}>
          <TouchableOpacity onPress={handleNotNow}>
            <Text className='text-muted text-center text-lg'>
              {t('paywall.secondary_action')}
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
}