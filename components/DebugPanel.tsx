import database from '@/model/database';
import Flag from '@/model/flag';
import Thing from '@/model/thing';
import { seedHistoricalData } from '@/scripts/seedHistoricalData';
import syncDatabase from '@/services/sync_service';
import { useAuthStore } from '@/stores/authStore';
import { setFlag, useFlagStore } from '@/stores/flagStore';
import { useProductStore } from '@/stores/productStore';
import { useThingStore } from '@/stores/thingStore';
import React, { useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Purchases from 'react-native-purchases';

export default function DebugPanel() {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const flagStore = useFlagStore();
  const thingStore = useThingStore();
  const authStore = useAuthStore();
  const productStore = useProductStore();

  const syncData = async () => {
    await syncDatabase()
  }

  const clearAllData = async () => {
    Alert.alert(
      'Clear All Data',
      'This will delete ALL things and reset ALL flags. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: async () => {
            try {
              setIsLoading(true);
              await database.write(async () => {
                // Delete all things
                const things = await database.get<Thing>('things').query().fetch();
                await Promise.all(things.map(thing => thing.markAsDeleted()));
                
                // Delete all flags
                const flags = await database.get<Flag>('flags').query().fetch();
                await Promise.all(flags.map(flag => flag.markAsDeleted()));
              });
              Alert.alert('Success', 'All data cleared!');
            } catch (error) {
              console.error('Error clearing data:', error);
              Alert.alert('Error', 'Failed to clear data');
            } finally {
              setIsLoading(false);
            }
          }
        }
      ]
    );
  };

  const clearThingsOnly = async () => {
    Alert.alert(
      'Clear Things',
      'This will delete ALL journal entries but keep flags. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear Things',
          style: 'destructive',
          onPress: async () => {
            try {
              setIsLoading(true);
              await database.write(async () => {
                const things = await database.get<Thing>('things').query().fetch();
                await Promise.all(things.map(thing => thing.markAsDeleted()));
              });
              Alert.alert('Success', 'All journal entries cleared!');
            } catch (error) {
              console.error('Error clearing things:', error);
              Alert.alert('Error', 'Failed to clear journal entries');
            } finally {
              setIsLoading(false);
            }
          }
        }
      ]
    );
  };

  const seedData = async () => {
    try {
      setIsLoading(true);
      await seedHistoricalData();
      Alert.alert('Success', 'Successfully added 100 historical entries!');
    } catch (error) {
      console.error('Error seeding data:', error);
      Alert.alert('Error', 'Failed to seed data. Check console for details.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetOnboarding = async () => {
    try {
      await setFlag('onboardingCompleted', false);
      Alert.alert('Success', 'Onboarding reset! App will show onboarding flow again.');
    } catch (error) {
      console.error('Error resetting onboarding:', error);
      Alert.alert('Error', 'Failed to reset onboarding');
    }
  };

  const completeOnboarding = async () => {
    try {
      await setFlag('onboardingCompleted', true);
      Alert.alert('Success', 'Onboarding marked as completed!');
    } catch (error) {
      console.error('Error completing onboarding:', error);
      Alert.alert('Error', 'Failed to complete onboarding');
    }
  };

  const resetPaywallFlag = async () => {
    try {
      await setFlag('paywallShown', false);
      Alert.alert('Success', 'Paywall flag reset! Paywall will show again at entry limit.');
    } catch (error) {
      console.error('Error resetting paywall flag:', error);
      Alert.alert('Error', 'Failed to reset paywall flag');
    }
  };

  const setPaywallShown = async () => {
    try {
      await setFlag('paywallShown', true);
      Alert.alert('Success', 'Paywall marked as shown!');
    } catch (error) {
      console.error('Error setting paywall flag:', error);
      Alert.alert('Error', 'Failed to set paywall flag');
    }
  };

  const resetHistoryHint = async () => {
    try {
      await setFlag('historyHintShown', false);
      Alert.alert('Success', 'History hint reset! Hint will show again.');
    } catch (error) {
      console.error('Error resetting history hint:', error);
      Alert.alert('Error', 'Failed to reset history hint');
    }
  };

  const setHistoryHintShown = async () => {
    try {
      await setFlag('historyHintShown', true);
      Alert.alert('Success', 'History hint marked as shown!');
    } catch (error) {
      console.error('Error setting history hint flag:', error);
      Alert.alert('Error', 'Failed to set history hint flag');
    }
  };

  const cancelSubscription = async () => {
    Alert.alert(
      'Cancel Subscription',
      'This will cancel your subscription. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Cancel Subscription',
          style: 'destructive',
          onPress: async () => {
            try {
              setIsLoading(true);
              await Purchases.invalidateCustomerInfoCache();
              Alert.alert('Success', 'Subscription invalidated! (Debug only)');
            } catch (error) {
              console.error('Error canceling subscription:', error);
              Alert.alert('Error', 'Failed to cancel subscription');
            } finally {
              setIsLoading(false);
            }
          }
        }
      ]
    );
  };

  const signOut = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            try {
              setIsLoading(true);
              await authStore.logout();
              Alert.alert('Success', 'Successfully signed out!');
            } catch (error) {
              console.error('Error signing out:', error);
              Alert.alert('Error', 'Failed to sign out');
            } finally {
              setIsLoading(false);
            }
          }
        }
      ]
    );
  };

  if (!isVisible) {
    return (
      <TouchableOpacity
        onPress={() => setIsVisible(true)}
        className="absolute top-12 left-4 bg-red-500 px-3 py-2 rounded-full z-50"
      >
        <Text className="text-white text-xs font-bold">DEBUG</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View className="absolute top-0 left-0 right-0 bottom-0 bg-black/80 z-50">
      <View className="bg-white m-4 mt-16 rounded-lg p-4 flex-1">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-lg font-bold">Debug Panel</Text>
          <TouchableOpacity
            onPress={() => setIsVisible(false)}
            className="bg-gray-300 px-3 py-1 rounded"
          >
            <Text>Close</Text>
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={true} className="flex-1">
          {/* Data Status */}
          <View className="mb-6">
            <Text className="font-semibold mb-2">Current Status:</Text>
            <Text className="text-sm">• Things: {thingStore.things.length}</Text>
            <Text className="text-sm">• Onboarding: {flagStore.flags.onboardingCompleted ? 'Completed' : 'Not completed'}</Text>
            <Text className="text-sm">• Paywall shown: {flagStore.flags.paywallShown ? 'Yes' : 'No'}</Text>
            <Text className="text-sm">• History hint shown: {flagStore.flags.historyHintShown ? 'Yes' : 'No'}</Text>
            <Text className="text-sm">• Flags loading: {flagStore.loading ? 'Yes' : 'No'}</Text>
            <Text className="text-sm">• Auth: {authStore.authenticated ? `Signed in (${authStore.user?.email || 'No email'})` : authStore.isAnonymous ? 'Anonymous' : 'Not signed in'}</Text>
            <Text className="text-sm">• Subscription: {productStore.isEnabled ? 'Active' : 'Inactive'}</Text>
          </View>

          {/* Data Management */}
          <View className="mb-6">
            <Text className="font-semibold mb-3">Data Management:</Text>
            
            <TouchableOpacity
              onPress={seedData}
              disabled={isLoading}
              className="bg-blue-500 p-3 rounded mb-2"
            >
              <Text className="text-white text-center font-medium">
                {isLoading ? 'Seeding...' : 'Seed 100 Historical Entries'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={clearThingsOnly}
              disabled={isLoading}
              className="bg-orange-500 p-3 rounded mb-2"
            >
              <Text className="text-white text-center font-medium">
                Clear All Journal Entries
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={clearAllData}
              disabled={isLoading}
              className="bg-red-500 p-3 rounded mb-2"
            >
              <Text className="text-white text-center font-medium">
                Clear ALL Data (Things + Flags)
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={syncData}
              className="bg-blue-500 p-3 rounded mb-2"
            >
              <Text className="text-white text-center font-medium">
                Sync Database
              </Text>
            </TouchableOpacity>
          </View>

          {/* Flag Management */}
          <View className="mb-6">
            <Text className="font-semibold mb-3">Flag Management:</Text>
            
            <View className="mb-4">
              <Text className="text-sm font-medium mb-2">Onboarding:</Text>
              <View className="flex-row gap-2">
                <TouchableOpacity
                  onPress={resetOnboarding}
                  className="bg-purple-500 p-2 rounded flex-1"
                >
                  <Text className="text-white text-center text-sm">Reset</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={completeOnboarding}
                  className="bg-green-500 p-2 rounded flex-1"
                >
                  <Text className="text-white text-center text-sm">Complete</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View className="mb-4">
              <Text className="text-sm font-medium mb-2">Paywall:</Text>
              <View className="flex-row gap-2">
                <TouchableOpacity
                  onPress={resetPaywallFlag}
                  className="bg-purple-500 p-2 rounded flex-1"
                >
                  <Text className="text-white text-center text-sm">Reset</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={setPaywallShown}
                  className="bg-green-500 p-2 rounded flex-1"
                >
                  <Text className="text-white text-center text-sm">Set Shown</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View>
              <Text className="text-sm font-medium mb-2">History Hint:</Text>
              <View className="flex-row gap-2">
                <TouchableOpacity
                  onPress={resetHistoryHint}
                  className="bg-purple-500 p-2 rounded flex-1"
                >
                  <Text className="text-white text-center text-sm">Reset</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={setHistoryHintShown}
                  className="bg-green-500 p-2 rounded flex-1"
                >
                  <Text className="text-white text-center text-sm">Set Shown</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Subscription Management */}
          <View className="mb-6">
            <Text className="font-semibold mb-3">Subscription Management:</Text>
            
            <TouchableOpacity
              onPress={cancelSubscription}
              disabled={isLoading}
              className="bg-orange-500 p-3 rounded mb-2"
            >
              <Text className="text-white text-center font-medium">
                {isLoading ? 'Canceling...' : 'Cancel Subscription (Debug)'}
              </Text>
            </TouchableOpacity>
            
            <Text className="text-xs text-gray-500 text-center">
              Invalidates customer info cache for testing
            </Text>
          </View>

          {/* Auth Management */}
          <View className="mb-6">
            <Text className="font-semibold mb-3">Auth Management:</Text>
            
            <TouchableOpacity
              onPress={signOut}
              disabled={isLoading || !authStore.authenticated}
              className={`p-3 rounded ${!authStore.authenticated ? 'bg-gray-300' : 'bg-red-500'}`}
            >
              <Text className={`text-center font-medium ${!authStore.authenticated ? 'text-gray-500' : 'text-white'}`}>
                {isLoading ? 'Signing out...' : 'Sign Out'}
              </Text>
            </TouchableOpacity>
            
            {!authStore.authenticated && (
              <Text className="text-xs text-gray-500 mt-2 text-center">
                Not currently signed in
              </Text>
            )}
          </View>

          {/* Warning */}
          <View className="bg-yellow-100 p-3 rounded">
            <Text className="text-yellow-800 text-xs">
              ⚠️ This panel is for development only. Remove from production builds.
            </Text>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}