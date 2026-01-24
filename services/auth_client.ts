import getApiUrl from "@/lib/getApiUrl"
import { expoClient } from "@better-auth/expo/client"
import { anonymousClient } from "better-auth/client/plugins"
import { createAuthClient } from "better-auth/react"
import * as SecureStore from "expo-secure-store"

export const authClient = createAuthClient({
  baseURL: getApiUrl('auth'),
  plugins: [
    expoClient({
      storage: SecureStore,
    }),
    anonymousClient()
  ],
})
export default authClient