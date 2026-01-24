import { expoClient } from "@better-auth/expo/client"
import { anonymousClient } from "better-auth/client/plugins"
import { createAuthClient } from "better-auth/react"
import * as SecureStore from "expo-secure-store"

const getApiBaseUrl = () => {
  if (__DEV__) {
    return 'http://192.168.1.235:3000/auth'
  }
  return 'https://onegoodthing.vectrdigital.com/api/auth'
}

const API_BASE_URL = getApiBaseUrl()

export const authClient = createAuthClient({
  baseURL: API_BASE_URL,
  plugins: [
    expoClient({
      storage: SecureStore,
    }),
    anonymousClient()
  ],
})
export default authClient