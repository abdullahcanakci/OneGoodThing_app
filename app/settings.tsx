import { useAuthStore } from '@/stores/authStore';
import { setFlag, useFlag } from '@/stores/flagStore';
import { useProductStore } from '@/stores/productStore';
import * as AppleAuthentication from 'expo-apple-authentication';
import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { useMemo } from 'react';
import {
  Linking,
  Pressable,
  Switch,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

export default function SettingsScreen() {
  const router = useRouter();
  const { authenticated, signInWithApple } = useAuthStore();
  const { isEnabled: hasActiveCare, restore } = useProductStore()
  const syncEnabled = useFlag('syncEnabled');

  const canUseSync = useMemo(() => authenticated && hasActiveCare, [authenticated, hasActiveCare]);

  const handleAppleSignIn = async (): Promise<boolean> => {
    try {
      return await signInWithApple();
    } catch (e: any) {
      // Silent failure per spec (including cancel)
      return false;
    }
  };

  const requestEnableSync = () => {
    if (canUseSync) {
      setFlag('syncEnabled', true);

      return;
    }
    
    router.push('/paywall')
  };

  const requestDisableSync = () => {
    setFlag('syncEnabled', false);
  };

  const onSyncSwitchChange = (next: boolean) => {
    if (next) requestEnableSync();
    else requestDisableSync();
  };

  const onPressSyncRow = () => {
    if (syncEnabled) requestDisableSync();
    else requestEnableSync();
  };

  const handleCarePress = () => {
    if (hasActiveCare) {
      return;
    }

    router.push('/paywall');
  };

  const restorePurchases = async () => {
    await restore()
  }

  const openPrivacyPolicy = () =>
    WebBrowser.openBrowserAsync('https://onegoodthing.vectrdigital.com/privacy-policy.html');

  const openTermsOfUse = () =>
    WebBrowser.openBrowserAsync('https://onegoodthing.vectrdigital.com/terms-of-use.html');

  const openEmail = () => Linking.openURL('mailto:dev@vectrdigital.com');

  return (
    <View className='flex-1 justify-between px-8 pb-8'>
      <View className="flex-1 justify-center gap-4">
        {/* Account */}
        <View className="bg-white rounded-2xl p-4 shadow-sm">
          <Text className="text-xs uppercase tracking-widest text-muted mb-2 opacity-60">You</Text>

          {!authenticated ? (
            <View className="space-y-3">
              <AppleAuthentication.AppleAuthenticationButton
                buttonType={AppleAuthentication.AppleAuthenticationButtonType.CONTINUE}
                buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.WHITE}
                cornerRadius={12}
                onPress={handleAppleSignIn}
                style={{ width: '100%', height: 44 }}
              />

              <Text className='text-sm text-muted mt-2'>Only needed for backup & sync</Text>
            </View>
          ) : (
            <View className="space-y-1">
              <Text className="text-text text-base">Signed in with Apple</Text>
              <Text className="text-muted text-sm">You're all set.</Text>
            </View>
          )}
        </View>

        {/* Your Data */}
        <View className="bg-white rounded-2xl p-4 shadow-sm">
          <Text className="text-xs uppercase tracking-widest text-muted mb-2 opacity-60">Your Data</Text>

          <Pressable onPress={onPressSyncRow} className="py-2">
            <View className="flex-row items-center justify-between">
              <View className="flex-1 pr-4">
                <Text className="text-text text-base">Sync across devices</Text>

                {!canUseSync ? (
                  <Text className="text-muted text-sm mt-1">Off • Optional with Care</Text>
                ) : (
                  <Text className="text-muted text-sm mt-1">{syncEnabled ? 'On · Syncing' : 'Off · Turn on anytime'}</Text>
                )}
              </View>

              {canUseSync ? (
                <Switch
                  value={syncEnabled}
                  onValueChange={onSyncSwitchChange}
                  trackColor={{ false: '#d1d5db', true: '#6b7280' }}
                  thumbColor={syncEnabled ? '#374151' : '#f9fafb'}
                />
              ) : (
                <Text className="text-accent text-sm">Learn</Text>
              )}
            </View>
          </Pressable>
        </View>

        {/* Subscription */}
        <View className="bg-white rounded-2xl p-4 shadow-sm">
          <Text className="text-xs uppercase tracking-widest text-muted mb-2 opacity-60">Subscription</Text>

          <TouchableOpacity onPress={handleCarePress} className="py-2">
            <View className="flex-row items-center justify-between">
              <View className="flex-1 pr-4">
                <Text className="text-text text-base">Care</Text>
                <Text className="text-muted text-sm mt-1">Gentle backup for your entries</Text>
              </View>
            </View>
          </TouchableOpacity>

          <Text className="text-muted text-sm mt-3">{hasActiveCare ? 'Care is on' : 'Care is currently off'}</Text>



          <TouchableOpacity onPress={restorePurchases} className='mt-3'>
            <Text className='text-xs text-muted'>Restore Purchases</Text>
          </TouchableOpacity>
        </View>

        {/* About */}
        <View className="bg-white rounded-2xl p-4 shadow-sm">
          <Text className="text-xs uppercase tracking-widest text-muted mb-2 opacity-60">About</Text>

          <View className="space-y-3 pt-2 gap-1">
            <TouchableOpacity onPress={openPrivacyPolicy}>
              <Text className="text-accent text-base">Privacy Policy</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={openTermsOfUse}>
              <Text className="text-accent text-base">Terms of Use</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={openEmail}>
              <Text className="text-accent text-base">Send us a note</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="items-center">
          <Text className="text-muted text-sm">Version {Constants.expoConfig?.version || '1.0.0'}</Text>
        </View>
      </View>
      {/* Footer */}
    </View>
  );
}
