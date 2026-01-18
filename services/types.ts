import { z } from 'zod'

export const AppleSignInRequestSchema = z.object({
  identityToken: z.string().min(1),
  authorizationCode: z.string().optional()
})

export const AppleSignInResponseSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
  user: z.object({
    id: z.string(),
    email: z.string().nullable(),
    isPrivateEmail: z.boolean(),
    createdAt: z.string(),
    status: z.enum(['active', 'disabled'])
  })
})

export const RefreshTokenRequestSchema = z.object({
  refreshToken: z.string().min(1)
})

export const RefreshTokenResponseSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string()
})

export const LogoutRequestSchema = z.object({
  refreshToken: z.string().min(1)
})

export const AnonymousLoginRequestSchema = z.object({})

export const AnonymousLoginResponseSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
  user: z.object({
    id: z.string(),
    createdAt: z.string(),
    status: z.enum(['active', 'disabled'])
  })
})