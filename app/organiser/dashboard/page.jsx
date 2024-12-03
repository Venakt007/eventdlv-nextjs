'use client'
import Loader2 from '@/components/ui/Loader2'
import React from 'react'
import { useSelector } from 'react-redux'

const OrganiserDashboard = () => {
  const { user } = useSelector((state) => state.auth)

  if (user.userType !== 'Organiser') {
    return (
      <div className='loader-container'>
        <Loader2 />
      </div>
    )
  }

  return (
    <div className='container mx-auto px-4 py-8'>
      <h1 className='text-3xl font-bold mb-4'>Welcome, Organiser!</h1>
      <p className='text-lg'>Manage your events and settings here.</p>
    </div>
  )
}

export default OrganiserDashboard
