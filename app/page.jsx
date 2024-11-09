// pages/index.js

'use client'

import { useSelector } from 'react-redux'
import MainLayout from '@/layout/MainLayout'
import Loader2 from '@/components/ui/Loader2'

export default function Home() {
  const { loading } = useSelector((state) => state.auth)

  if (loading) {
    return (
      <div className='flex items-center justify-center h-screen'>
        <Loader2 />
      </div>
    )
  }
  return (
    <MainLayout>
      <div className='flex flex-col items-center font-sans px-4 py-4'>
        <h1 className='text-4xl font-bold mb-4'>Welcome to the EventDTL</h1>
      </div>
    </MainLayout>
  )
}
