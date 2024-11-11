'use client'

import MainLayout from '@/layout/MainLayout'

export default function Home() {
  return (
    <MainLayout>
      <div className='flex flex-col items-center font-sans px-4 py-4'>
        <h1 className='text-4xl font-bold mb-4'>Welcome to the EventDTL</h1>
      </div>
    </MainLayout>
  )
}
