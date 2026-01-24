import '@/assets/style/global.css';
import DebugPanel from '@/components/DebugPanel';
import { SafeAreaView } from '@/components/SafeAreaView';
import '@/i18n';
import { useAuthStore } from '@/stores/authStore';
import { useFlagStore } from '@/stores/flagStore';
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
  const { initializeAuth } = useAuthStore()

  useEffect(() => {
    initializeAuth()
  }, [])

  return (
    <SafeAreaView className="flex-1 bg-bg" edges={['top']}>
      {
        fontsLoaded && !loading &&
        <Stack screenOptions={{ headerShown: false }} />
      }
      {/* Debug Panel - Remove in production */}
      {fontsLoaded && !loading && <DebugPanel />}
    </SafeAreaView>
  );
}
