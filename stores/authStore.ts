import authService from '@/services/auth_service'
import { create } from 'zustand'

interface User {
  id: string
  email?: string | null
  isPrivateEmail?: boolean
  createdAt: Date
  isAnonymous?: boolean | null
}

interface AuthState {
  authenticated: boolean
  loading: boolean
  user: User | null
  session: any | null
  error: string | null,
  isAnonymous: boolean
}

interface AuthStore extends AuthState {
  initializeAuth: () => Promise<void>
  signInWithApple: () => Promise<boolean>
  logout: () => Promise<void>
  clearError: () => void
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  authenticated: false,
  isAnonymous: true,
  loading: false,
  user: null,
  session: null,
  error: null,

  initializeAuth: async () => {
    set({ loading: true, error: null })
    
    try {
      const result = await authService.authenticateUser()
      
      set({
        authenticated: !!result?.user && !result?.user.isAnonymous,
        loading: false,
        session: result,
        user: result?.user || null,
        error: null,
        isAnonymous: !!result?.user.isAnonymous
      })
    } catch (error) {
      console.debug('Auth initialization failed:', error)
      set({
        authenticated: false,
        loading: false,
        session: null,
        user: null,
        isAnonymous: true,
        error: error instanceof Error ? error.message : 'Authentication failed'
      })
    }
  },

  signInWithApple: async (): Promise<boolean> => {
    set({ loading: true, error: null })
    
    try {
      const result = await authService.handleAppleSignIn()
      console.log(result)
      set({
        authenticated: !!result?.user,
        loading: false,
        session: result,
        user: result?.user || null,
        error: null
      })
      
      return true
    } catch (error) {
      console.error('Apple sign-in failed:', error)
      set({
        loading: false,
        error: error instanceof Error ? error.message : 'Apple sign-in failed'
      })
      return false
    }
  },

  logout: async () => {
    try {
      await authService.clearSession()
      set({
        authenticated: false,
        loading: false,
        user: null,
        session: null,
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