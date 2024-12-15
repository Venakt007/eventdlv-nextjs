'use client'
import Loader2 from '@/components/ui/Loader2'
import { useRouter } from 'next/navigation'
import React from 'react'
import { useSelector } from 'react-redux'
import { toast } from 'sonner'

const OrganiserDashboard = () => {
  const { user } = useSelector((state) => state.auth)
  const router = useRouter()

  if (user.userType !== 'organiser') {
    toast.info('You are not an organiser.')
    router.push('/organiser/dashboard/settings/application')
  }

  return (
    <div className='container  font-sans mx-auto px-4 py-8'>
      <h1 className='text-3xl  mb-4'>Welcome, Organiser!</h1>
      <p className='text-lg'>Manage your events and settings here.</p>
    </div>
  )
}

export default OrganiserDashboard
