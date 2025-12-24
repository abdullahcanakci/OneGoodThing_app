import thing_service from '@/services/thing_service';
import notification_service from '@/services/notification_service';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import useHasThingToday from '@/hooks/useHasThingToday';

export default function WriteScreen() {
  const { t } = useTranslation()
  const [text, setText] = useState('')
  const router = useRouter()
  const hasThingCreatedToday = useHasThingToday();

  // Redirect to Landing "already wrote today" state if user tries to access Write screen when today already written
  useEffect(() => {
    if (hasThingCreatedToday) {
      router.replace('/landing');
    }
  }, [hasThingCreatedToday, router]);

  const handleTextChange = (newText: string) => {
      setText(newText);
  };

  const onDone = async () => {
    const input = text.trim()

    if (input.length === 0) {
      return
    }

    try {
      await thing_service.createThing(input)
      
      await notification_service.requestPermissionAfterSave()
      
      const shouldShowPaywall = await checkShouldShowPaywall()
      
      if (shouldShowPaywall) {
        router.replace('/paywall')
      } else {
        router.replace('/close')
      }
    } catch (error) {
      console.error('Failed to save thing:', error)
    }
  }

  const checkShouldShowPaywall = async (): Promise<boolean> => {
    try {
      const count = await thing_service.getThingCount()
      
      if (count >= 15) {
        return true
      }
      
      return false
    } catch (error) {
      console.error('Failed to check paywall condition:', error)
      return false
    }
  }

  // Show loading state while checking if user already wrote today
  if (hasThingCreatedToday) {
    return null;
  }

  return (
    <KeyboardAvoidingView className='flex-1' behavior='padding' >
      <View className="flex-1 w-full flex-col items-start justify-end p-8">
          <Text className='text-3xl text-text mb-4'>{t('write.title')}</Text>
          <TextInput
            value={text}
            autoFocus
            multiline={true}
            numberOfLines={2}
            enablesReturnKeyAutomatically={false}
            inputMode='text'
            textAlignVertical='top'
            className='bg-bg-input text-lg p-4 rounded-ogt w-full min-h-20'
            placeholder={t('write.placeholder')}
            placeholderTextColor="rgba(28,28,28,0.4)"
            onChangeText={handleTextChange}
          />
          
        <View className='w-full flex-row justify-end mt-4'>
          <TouchableOpacity onPress={onDone} >
            <Text className='text-accent text-xl'>
              {t('actions.done')}
            </Text>
          </TouchableOpacity>
        </View>

      </View>
    </KeyboardAvoidingView>

  );
}