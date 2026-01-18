import * as SecureStore from 'expo-secure-store'
import type { z } from 'zod'
import type {
  AnonymousLoginResponseSchema,
  RefreshTokenRequestSchema,
  RefreshTokenResponseSchema
} from './types'

type AnonymousLoginResponse = z.infer<typeof AnonymousLoginResponseSchema>
type RefreshTokenRequest = z.infer<typeof RefreshTokenRequestSchema>
type RefreshTokenResponse = z.infer<typeof RefreshTokenResponseSchema>

const API_BASE_URL = 'http://localhost:3000' // TODO: Make this configurable

const SECURE_STORE_KEYS = {
  ACCESS_TOKEN: 'accessToken',
  REFRESH_TOKEN: 'refreshToken'
} as const

class AuthService {
  async getStoredTokens() {
    try {
      const [accessToken, refreshToken] = await Promise.all([
        SecureStore.getItemAsync(SECURE_STORE_KEYS.ACCESS_TOKEN),
        SecureStore.getItemAsync(SECURE_STORE_KEYS.REFRESH_TOKEN)
      ])
      return { accessToken, refreshToken }
    } catch (error) {
      console.error('Error getting stored tokens:', error)
      return { accessToken: null, refreshToken: null }
    }
  }

  async storeTokens(accessToken: string, refreshToken: string) {
    try {
      await Promise.all([
        SecureStore.setItemAsync(SECURE_STORE_KEYS.ACCESS_TOKEN, accessToken),
        SecureStore.setItemAsync(SECURE_STORE_KEYS.REFRESH_TOKEN, refreshToken)
      ])
    } catch (error) {
      console.error('Error storing tokens:', error)
      throw error
    }
  }

  async clearTokens() {
    try {
      await Promise.all([
        SecureStore.deleteItemAsync(SECURE_STORE_KEYS.ACCESS_TOKEN),
        SecureStore.deleteItemAsync(SECURE_STORE_KEYS.REFRESH_TOKEN)
      ])
    } catch (error) {
      console.error('Error clearing tokens:', error)
    }
  }

  async anonymousLogin(): Promise<AnonymousLoginResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/anonymous`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({})
      })

      if (!response.ok) {
        throw new Error(`Anonymous login failed: ${response.status} ${response.statusText}`)
      }

      const data: AnonymousLoginResponse = await response.json()
      await this.storeTokens(data.accessToken, data.refreshToken)
      return data
    } catch (error) {
      console.error('Anonymous login error:', error)
      throw error
    }
  }

  async refreshTokens(refreshToken: string): Promise<RefreshTokenResponse> {
    try {
      const payload: RefreshTokenRequest = { refreshToken }
      
      const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      })

      if (!response.ok) {
        throw new Error(`Token refresh failed: ${response.status} ${response.statusText}`)
      }

      const data: RefreshTokenResponse = await response.json()
      await this.storeTokens(data.accessToken, data.refreshToken)
      return data
    } catch (error) {
      console.error('Token refresh error:', error)
      throw error
    }
  }

  async authenticateUser(): Promise<{ accessToken: string; refreshToken: string; user?: any }> {
    try {
      const { refreshToken } = await this.getStoredTokens()

      if (refreshToken) {
        try {
          const refreshResponse = await this.refreshTokens(refreshToken)
          return {
            accessToken: refreshResponse.accessToken,
            refreshToken: refreshResponse.refreshToken
          }
        } catch (refreshError) {
          console.log('Token refresh failed, attempting anonymous login')
        }
      }

      const loginResponse = await this.anonymousLogin()
      return {
        accessToken: loginResponse.accessToken,
        refreshToken: loginResponse.refreshToken,
        user: loginResponse.user
      }
    } catch (error) {
      console.error('Authentication failed:', error)
      throw error
    }
  }
}

export default new AuthService()