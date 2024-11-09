'use client'

import { Provider } from 'react-redux'
import { store } from '@/store/store'
import { useEffect, useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import Loader2 from '@/components/ui/Loader2'

function AuthTrigger() {
  const auth = useAuth()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.resolve(auth.initAuth()).finally(() => setLoading(false))
  }, [auth])

  if (loading) {
    return (
      <>
        <Loader2 />
      </>
    )
  }

  return null
}

export function Providers({ children }) {
  return (
    <Provider store={store}>
      <AuthTrigger />
      {children}
    </Provider>
  )
}
