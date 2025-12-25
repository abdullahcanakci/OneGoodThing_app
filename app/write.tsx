import thing_service from '@/services/thing_service';
import notification_service from '@/services/notification_service';
import { useRouter } from 'expo-router';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Text, TextInput, TextInputContentSizeChangeEvent, TouchableOpacity, View } from 'react-native';
import useTodaysThing from '@/hooks/useHasThingToday';
import useCreateThing from '@/hooks/useCreateThing';
import usePaywall from '@/hooks/usePaywall';

export default function WriteScreen() {
  const { t } = useTranslation()
  const todaysThing = useTodaysThing()
  const [text, setText] = useState(todaysThing?.content ?? '')
  const [rerenderKey, setRerenderKey] = useState(1);
  const [height, setHeight] = useState(48);
  const router = useRouter()
  const { saveThing } = useCreateThing()
  const { showPaywall } = usePaywall()


  const handleTextChange = (newText: string) => {
    setRerenderKey(rerenderKey + 1)

    setText(newText);
  };

  const onDone = async () => {
    const input = text.trim()

    if (input.length === 0) {
      return
    }

    try {
      await saveThing(input)

      await notification_service.requestPermissionAfterSave()

      if (showPaywall) {
        router.replace('/paywall')
      } else {
        router.replace('/close')
      }
    } catch (error) {
      console.error('Failed to save thing:', error)
    }
  }

  const onContentSizeChange = (event: TextInputContentSizeChangeEvent) => {
    setHeight(Math.max(40, event.nativeEvent.contentSize.height))
  }



  return (
    <KeyboardAvoidingView className='flex-1' behavior='padding' >
      <View className="flex-1 w-full flex-col items-start justify-end p-8">
        <Text className='text-2xl text-text mb-4'>{t('write.title')}</Text>
        <TextInput
          value={text}
          key={rerenderKey}
          autoFocus
          multiline={true}
          numberOfLines={2}
          enablesReturnKeyAutomatically={false}
          inputMode='text'
          textAlignVertical='top'
          className='bg-bg-input text-lg px-4 rounded-ogt w-full max-h-2/3'
          placeholder={t('write.placeholder')}
          placeholderTextColor="rgba(28,28,28,0.4)"
          onChangeText={handleTextChange}
          onContentSizeChange={onContentSizeChange}
          style={{ height }}
        />

        <View className='w-full flex-row justify-end mt-4'>
          <TouchableOpacity onPress={onDone}>
            <Text className='text-accent text-xl'>
              {t('actions.done')}
            </Text>
          </TouchableOpacity>
        </View>

      </View>
    </KeyboardAvoidingView>

  );
}