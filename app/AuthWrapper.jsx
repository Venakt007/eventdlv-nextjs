'use client'

import { useAuth } from '@/hooks/useAuth'

export default function AuthWrapper({ children }) {
  useAuth() // This will handle token refresh and auto-logout
  return <>{children}</>
}
