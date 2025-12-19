import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';
import Animated, { Easing, FadeInDown } from 'react-native-reanimated';


export default function HomeScreen() {
  const {t} = useTranslation()

  return (
    <View className="flex-1 flex-col itens-start justify-between p-8">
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
        <TouchableOpacity >
          <Text className='text-accent text-xl'>
            {t('actions.done')}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}