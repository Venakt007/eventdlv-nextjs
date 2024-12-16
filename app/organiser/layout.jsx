'use client'
import React from 'react'
import { useSelector } from 'react-redux'
import Navbar from '@/components/layout/navbar/navbar'
import Footer from '@/components/layout/footer/footer'
import OrganiserSidebar from '@/components/layout/sidebar/OrgSidebar'
import checkOrg from '@/hooks/checkOrg'

const OrganizerLayout = ({ children, centerContent = false }) => {
  const { user, isRouting } = useSelector((state) => state.auth)

  if (!user) {
    return (
      <div className='flex items-center justify-center min-h-screen'>
        <Loader2 />
      </div>
    )
  }
  if (user.userType === 'normal' && isRouting == true) {
    return (
      <div>
        <Navbar className='sticky top-0 z-50 w-full' />
        <main className='min-h-screen'>
          <div>{children}</div>
        </main>
        <Footer />
      </div>
    )
  } else if (
    user.userType === 'organiser' ||
    (user.userType === 'orgInreview' && isRouting == true)
  ) {
    return (
      <div className='flex min-h-screen'>
        <OrganiserSidebar />
        <div
          className={`flex flex-1 min-h-screen px-5 py-5 ${
            user.userType === 'orgInreview' ? 'justify-center items-top' : ''
          }`}
        >
          <div>{children}</div>
        </div>
      </div>
    )
  }

  return null
}
export default checkOrg(OrganizerLayout)
