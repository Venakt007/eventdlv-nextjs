'use client'

import { Provider, useDispatch, useSelector } from 'react-redux'
import { store } from '@/store/store'
import { useEffect } from 'react'
import Loader2 from '@/components/ui/Loader2'
import { fetchUserData } from '../store/slices/authSlice'

function AuthTrigger() {
  const dispatch = useDispatch()
  const { currentLoading } = useSelector((state) => state.auth)

  useEffect(() => {
    dispatch(fetchUserData())
  }, [dispatch])

  if (currentLoading) {
    return <Loader2 />
  }
}

export function Providers({ children }) {
  return (
    <Provider store={store}>
      <AuthTrigger />
      {children}
    </Provider>
  )
}
