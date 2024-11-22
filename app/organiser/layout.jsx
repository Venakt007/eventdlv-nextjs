'use client'
import React, { useEffect, useRef } from 'react'
import { toast } from 'sonner'
import { useSelector } from 'react-redux'
import withAuth from '@/hooks/withAuth'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/layout/navbar/navbar'
import Footer from '@/components/layout/footer/footer'
import Loader2 from '@/components/ui/Loader2'
import OrganiserSidebar from '@/components/layout/sidebar/OrgSidebar'

const OrganizerLayout = ({ children }) => {
  const router = useRouter()
  const toastShown = useRef(false) // Track whether the toast has been shown

  const { user } = useSelector((state) => state.auth)
  console.log(user)

  useEffect(() => {
    if (user.userType === 'normal' && !toastShown.current) {
      toast.info('Apply For Organizer Profile')
      toastShown.current = true // Mark toast as shown
      router.push('/organiser/apply')
    } else if (user.userType === 'organiser') {
      router.push('/organiser/dashboard')
    } else if (user.userType === 'undefined') {
      router.push('/organiser/apply')
    }
  }, [user])

  if (user.userType === 'normal') {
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
  } else {
    return (
      <div className='loader-container'>
        <Loader2 />
      </div>
    )
  }
}

export default withAuth(OrganizerLayout)
