'use client'

import { Provider, useSelector } from 'react-redux'
import { store } from '@/store/store'
import { useEffect, useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import Loader2 from '@/components/ui/Loader2'

function AuthTrigger({ setLoading }) {
  const auth = useAuth()
  const { loading } = useSelector((state) => state.auth)

  useEffect(() => {
    Promise.resolve(auth.initAuth())
  }, [auth])

  useEffect(() => {
    setLoading(loading)
  }, [loading, setLoading])

  if (loading) {
    return <Loader2 />
  }

  return null
}

export function Providers({ children }) {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <Provider store={store}>
      <AuthTrigger setLoading={setIsLoading} />
      {!isLoading && children}
    </Provider>
  )
}
