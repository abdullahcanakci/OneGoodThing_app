import authService from '@/services/auth_service'
import { create } from 'zustand'

interface User {
  id: string
  createdAt: string
  status: 'active' | 'disabled'
}

interface AuthState {
  authenticated: boolean
  loading: boolean
  user: User | null
  accessToken: string | null
  error: string | null
}

interface AuthStore extends AuthState {
  initializeAuth: () => Promise<void>
  logout: () => Promise<void>
  clearError: () => void
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  authenticated: false,
  loading: false,
  user: null,
  accessToken: null,
  error: null,

  initializeAuth: async () => {
    set({ loading: true, error: null })
    
    try {
      const result = await authService.authenticateUser()
      
      set({
        authenticated: true,
        loading: false,
        accessToken: result.accessToken,
        user: result.user || null,
        error: null
      })
    } catch (error) {
      console.debug('Auth initialization failed:', error)
      set({
        authenticated: false,
        loading: false,
        accessToken: null,
        user: null,
        error: error instanceof Error ? error.message : 'Authentication failed'
      })
    }
  },

  logout: async () => {
    try {
      await authService.clearTokens()
      set({
        authenticated: false,
        loading: false,
        user: null,
        accessToken: null,
        error: null
      })
    } catch (error) {
      console.error('Logout failed:', error)
    }
  },

  clearError: () => {
    set({ error: null })
  }
}))