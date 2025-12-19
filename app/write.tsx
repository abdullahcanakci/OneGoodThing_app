import thing_service from '@/services/thing_service';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const { t } = useTranslation()
  const [text, setText] = useState('')
  const router = useRouter()

  const onDone = async () => {
    const input = text.trim()

    if (input.length === 0) {
      return
    }

    await thing_service.createThing(input)

    router.replace('/close')
  }

  return (
    <KeyboardAvoidingView className='flex-1' behavior='padding' >
      <View className="flex-1 w-full flex-col items-start justify-end p-8">
          <Text className='text-3xl text-text mb-4'>{t('write.title')}</Text>
          <TextInput
            value={text}
            autoFocus
            multiline={true}
            numberOfLines={10}
            enablesReturnKeyAutomatically={false}
            inputMode='text'
            textAlignVertical='top'
            className='bg-bg-input text-lg p-4 rounded-ogt w-full'
            onEndEditing={onDone}
            onChangeText={setText}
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