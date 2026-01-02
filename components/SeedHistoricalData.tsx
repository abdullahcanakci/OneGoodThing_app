import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { seedHistoricalData } from '@/scripts/seedHistoricalData';

export default function SeedHistoricalData() {
  const [isSeeding, setIsSeeding] = useState(false);
  const [isSeeded, setIsSeeded] = useState(false);

  const handleSeed = async () => {
    try {
      setIsSeeding(true);
      await seedHistoricalData();
      setIsSeeded(true);
      Alert.alert('Success', 'Successfully added 100 historical entries!');
    } catch (error) {
      console.error('Error seeding data:', error);
      Alert.alert('Error', 'Failed to seed data. Check console for details.');
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <View className="p-4 bg-gray-100 m-4 rounded-lg">
      <Text className="text-lg font-semibold mb-2">Historical Data Seeding</Text>
      <Text className="text-sm text-gray-600 mb-4">
        This will add 100 random "good things" across the last 365 days (max 1 per day)
      </Text>
      
      <TouchableOpacity
        onPress={handleSeed}
        disabled={isSeeding || isSeeded}
        className={`p-3 rounded-lg ${
          isSeeding || isSeeded 
            ? 'bg-gray-300' 
            : 'bg-blue-500'
        }`}
      >
        <Text className={`text-center font-medium ${
          isSeeding || isSeeded 
            ? 'text-gray-500' 
            : 'text-white'
        }`}>
          {isSeeding ? 'Seeding...' : isSeeded ? 'Already Seeded' : 'Seed Historical Data'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}