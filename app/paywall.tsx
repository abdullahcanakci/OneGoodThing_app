import usePaywall from '@/hooks/usePaywall';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';
import Purchases, { PurchasesStoreProduct } from 'react-native-purchases';
import Animated, { Easing, FadeInDown } from 'react-native-reanimated';

export default function PaywallScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { setPaywall } = usePaywall()
  const [product, setProduct] = useState<PurchasesStoreProduct | null>(null)

  useEffect(() => {
    const setUpProduct = async () => {
      const offerings = await Purchases.getOfferings();
      if (offerings.current !== null && offerings.current.availablePackages.length !== 0) {
        setProduct(offerings.current.annual?.product || null)
      }
    }

    setUpProduct()
  }, [])

  const handlePurchase = async () => {
    try {
      if (!product) {
        return
      }

      const res = await Purchases.purchaseStoreProduct(product)
      router.back()
    } catch (error) {
      console.error('Purchase failed:', error);
      //router.replace('/landing');
    }
  };

  const handleNotNow = async () => {
    await setPaywall()
    router.back()
  };
  return (
    <View className="flex-1 flex-col items-start p-8">
      <View></View>

      <View className='grow justify-center'>
        <Animated.View entering={FadeInDown.delay(100).easing(Easing.ease)}>
          <Text className='text-2xl text-text mb-6'>
            {t('paywall.headline')}
          </Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(300).easing(Easing.ease)}>
          <Text className='text-lg text-muted mb-2'>
            {t('paywall.body_line1')}
          </Text>
          <Text className='text-lg text-muted mb-2'>
            {t('paywall.body_line2')}
          </Text>
          <Text className='text-lg text-muted mb-2'>
            {t('paywall.body_line3')}
          </Text>
        </Animated.View>
      </View>

      <View className='w-full'>
        <Animated.View entering={FadeInDown.delay(600).easing(Easing.ease)}>
          <TouchableOpacity
            onPress={handlePurchase}
            className='bg-accent rounded-ogt p-3 mb-2'
          >
            <Text className='text-white text-center text-lg font-medium'>
              {t('paywall.primary_action', { price: product?.priceString })}
            </Text>
          </TouchableOpacity>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(800).easing(Easing.ease)}>
          <TouchableOpacity onPress={handleNotNow}>
            <Text className='text-muted text-center text-lg'>
              {t('paywall.secondary_action')}
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>

      <View className='w-full mt-2'>
        <Animated.View entering={FadeInDown.delay(1000).easing(Easing.ease)}>
          <Text className='text-muted text-xs text-center'>
            {t('paywall.footer')}
          </Text>
        </Animated.View>
      </View>
    </View>
  );
}