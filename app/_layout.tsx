import '@/assets/style/global.css';
import { SafeAreaView } from '@/components/SafeAreaView';
import '@/i18n';
import { useAuthStore } from '@/stores/authStore';
import { useFlagStore } from '@/stores/flagStore';
import { useProductStore } from '@/stores/productStore';
import {
  Poppins_300Light,
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_800ExtraBold,
  Poppins_900Black,
  useFonts
} from '@expo-google-fonts/poppins';
import { Stack } from 'expo-router';
import { useEffect } from 'react';
import Purchases from 'react-native-purchases';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  let [fontsLoaded] = useFonts({
    Poppins_300Light,
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_800ExtraBold,
    Poppins_900Black
  });

  const { loading } = useFlagStore()
  const { user, initializeAuth } = useAuthStore()
  const { initialize } = useProductStore()

  useEffect(() => {
    initializeAuth()
  }, [])

  useEffect(() => {
    if (!user) {
      return
    }

    const iosApiTestKey = 'test_jzbocJZNxKcIKpBEOonXufjYolD';
    const iosApiKey = 'appl_JCKmNNpePSGhrzNZinFQYrUezBr';

    Purchases.configure({ apiKey: iosApiKey, appUserID: user.id });
    initialize()
  }, [user?.id])

  return (
    <>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#F6F5F2' }} edges={['top']}>
        {fontsLoaded && !loading && (
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: '#F6F5F2' },
            }}
          />
        )}
      </SafeAreaView>
    </>
  );
}
