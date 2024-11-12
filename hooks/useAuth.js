'use client'

import { useDispatch, useSelector } from 'react-redux'
import { fetchUserData } from '../store/slices/authSlice'
import { useRouter } from 'next/navigation'

export const useAuth = () => {
  const dispatch = useDispatch()
  const router = useRouter()

  const { user, isAuthenticated, loading, error, lastChecked } = useSelector(
    (state) => state.auth
  )

  const initAuth = () => {
    const fiveMinutes = 5 * 60 * 1000
    const shouldCheck = !lastChecked || Date.now() - lastChecked > fiveMinutes

    if (!isAuthenticated && !loading && !error && shouldCheck) {
      try {
        dispatch(fetchUserData())
      } catch (error) {
        router.push('/auth/signin')
      }
    }
  }

  return {
    user,
    isAuthenticated,
    loading,
    error,
    initAuth,
  }
}
