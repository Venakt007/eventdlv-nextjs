'use client'

import React from 'react'
import { useSelector } from 'react-redux'
import withAuth from '@/hooks/withAuth'
import ChangePasswordForm from '@/components/auth/ChangePasswordForm'

function ProfilePage() {
  const { user } = useSelector((state) => state.auth)

  return (
    <div className='container mx-auto mt-10 p-5 font-sans'>
      <h1 className='text-3xl font-bold mb-5'>Profile Page</h1>
      <p className='text-xl'>Welcome, {user?.email}!</p>
      <ChangePasswordForm />
    </div>
  )
}

export default withAuth(ProfilePage)
