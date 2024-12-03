'use client'
import React from 'react'
import { useSelector } from 'react-redux'
import Navbar from '@/components/layout/navbar/navbar'
import Footer from '@/components/layout/footer/footer'
import OrganiserSidebar from '@/components/layout/sidebar/OrgSidebar'
import orgAuth from '@/hooks/orgAuth'

const OrganizerLayout = ({ children }) => {
  const { user, isRouting } = useSelector((state) => state.auth)

  if (
    (user.userType === 'normal' && isRouting == true) ||
    (user.userType === 'orgInreview' && isRouting == true)
  ) {
    return (
      <div>
        <Navbar className='sticky top-0 z-50 w-full' />
        <main className='min-h-screen'>
          <div>{children}</div>
        </main>
        <Footer />
      </div>
    )
  } else if (user.userType === 'organiser') {
    return (
      <div className='flex min-h-screen'>
        <OrganiserSidebar />
        <div className='flex flex-1 h-full px-5 py-5'>
          <div>{children}</div>
        </div>
      </div>
    )
  }

  return null
}

export default orgAuth(OrganizerLayout)
