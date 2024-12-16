'use client'

import Navbar from '@/components/layout/navbar/navbar'
import Footer from '@/components/layout/footer/footer'
import orgAuth from '@/hooks/orgAuth'

const MainLayout = ({ children }) => {
  return (
    <div>
      <Navbar className='sticky top-0 z-50 w-full' />
      <main className='min-h-screen '>
        <div>{children}</div>
      </main>
      <Footer />
    </div>
  )
}

export default orgAuth(MainLayout)
