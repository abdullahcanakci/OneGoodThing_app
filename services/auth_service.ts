import * as AppleAuthentication from 'expo-apple-authentication'
import authClient from './auth_client'

class AuthService {
  async getSession() {
    try {
      const session = await authClient.getSession()
      return session.data
    } catch (error) {
      console.error('Error getting session:', error)
      return null
    }
  }

  async clearSession() {
    try {
      await authClient.signOut()
    } catch (error) {
      console.error('Error clearing session:', error)
    }
  }

  async anonymousLogin() {
    try {
      const result = await authClient.signIn.anonymous()
      return result
    } catch (error) {
      console.error('Anonymous login error:', error)
      throw error
    }
  }

  async appleSignIn(identityToken: string) {
    try {
      const result = await authClient.signIn.social({
        provider: 'apple',
        idToken: {
          token: identityToken,
        }
    })
    console.log({result})
      return result
    } catch (error) {
      console.error('Apple sign-in error:', error)
      throw error
    }
  }

  async authenticateUser() {
    try {
      const session = await this.getSession()
      
      if (session?.user) {
        return session
      }

      const loginResponse = await this.anonymousLogin()
      return loginResponse.data
    } catch (error) {
      console.error('Authentication failed:', error)
      throw error
    }
  }

  async handleAppleSignIn() {
    try {
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      })
      if (credential.identityToken) {
        const result = await this.appleSignIn(
          credential.identityToken
        )
        return result.data
      }

      throw new Error('No identity token received')
    } catch (error) {
      console.error('Apple authentication failed:', error)
      throw error
    }
  }
}

export default new AuthService()