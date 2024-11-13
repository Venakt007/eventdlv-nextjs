'use client'

import { Provider, useDispatch } from 'react-redux'
import { store } from '@/store/store'
import { useEffect } from 'react'
import { fetchUserData } from '../store/slices/authSlice'

function AuthTrigger() {
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchUserData())
  }, [dispatch])
}

export function Providers({ children }) {
  return (
    <Provider store={store}>
      <AuthTrigger />
      {children}
    </Provider>
  )
}
