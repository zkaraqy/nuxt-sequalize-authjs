import { config } from "dotenv"

// https://nuxt.com/docs/api/configuration/nuxt-config
config();
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@sidebase/nuxt-auth', '@nuxt/image'],
  auth: {
    isEnabled: true,
    disableServerSideAuth: false,
    originEnvKey: process.env.ORIGIN_ENV_KEY || 'AUTH_ORIGIN',
    baseURL: process.env.BASE_URL || 'http://localhost:3000/api/auth',
    provider: {
      type: 'authjs',
      trustHost: false,
      defaultProvider: 'google',
      addDefaultCallbackUrl: true,
      cookieOptions: {
        // Atur cookie session secara eksplisit
        sessionToken: {
          name: 'next-auth.session-token',
          options: {
            httpOnly: true,
            sameSite: 'lax',
            path: '/',
            secure: process.env.NODE_ENV === 'production',
            maxAge: 30 * 24 * 60 * 60 // 30 days in seconds
          }
        }
      }
    },
    sessionRefresh: {
      enablePeriodically: false,
      enableOnWindowFocus: false,
    },
    session: {
      refetchInterval: 60000,
    }
  },
  runtimeConfig: {
    secretKey: process.env.SECRET_KEY
  }
})