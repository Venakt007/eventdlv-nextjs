// layouts/MainLayout.js
'use client'

import Navbar from '@/components/layout/navbar/navbar'
import Footer from '@/components/layout/footer/footer'
import Loader2 from '@/components/ui/Loader2'
import { useSelector } from 'react-redux'

const MainLayout = ({ children }) => {
  const { currentLoading } = useSelector((state) => state.auth)

  if (currentLoading) {
    return (
      <div className='flex items-center justify-center h-screen'>
        <Loader2 />
      </div>
    )
  }
  return (
    <div>
      <Navbar className='sticky top-0 z-50 w-full' />
      <main className='min-h-screen'>
        <div>{children}</div>
      </main>
      <Footer />
    </div>
  )
}

export default MainLayout
