'use client'
import Loader2 from '@/components/ui/Loader2'
import React from 'react'
import { useSelector } from 'react-redux'

const OrganiserDashboard = () => {
  const { user } = useSelector((state) => state.auth)

  if (user.userType !== 'organiser') {
    return (
      <div className='flex items-center justify-center min-h-screen'>
        <Loader2 />
      </div>
    )
  }

  return (
    <div className='container  font-sans mx-auto px-4 py-8'>
      <h1 className='text-3xl  mb-4'>Welcome, Organiser!</h1>
      <p className='text-lg'>Manage your events and settings here.</p>
    </div>
  )
}

export default OrganiserDashboard
