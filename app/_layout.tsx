import '@/assets/style/global.css';
import { SafeAreaView } from '@/components/SafeAreaView';
import '@/i18n';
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
import { Slot, Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import DebugPanel from '@/components/DebugPanel';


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

  return (
    <GestureHandlerRootView>
      <SafeAreaView className="flex-1 bg-bg" edges={['top']}>
        {
          fontsLoaded && !loading &&
          <Stack screenOptions={{ headerShown: false }} />
        }
        {/* Debug Panel - Remove in production */}
        {fontsLoaded && !loading && <DebugPanel />}
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}
