import { Text, View } from 'react-native'
import * as AppleAuthentication from 'expo-apple-authentication';



export default function SettingsScreen() {
  const onPress = async () => {
    try {
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });
      // signed in
      console.log({credential})
    } catch (e) {
      console.log({e: e.code})
      if (e.code === 'ERR_REQUEST_CANCELED') {
        // handle that the user canceled the sign-in flow
      } else {
        // handle other errors
      }
    }
  }


  return <View className='flex-1 flex-col items-start justify-between p-8'>
    <AppleAuthentication.AppleAuthenticationButton
      buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
      buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.BLACK}
      cornerRadius={5}
      onPress={onPress}
      style={{
        width: 200,
        height: 44,
      }}
    />
  </View>

}