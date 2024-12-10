'use client'
import Loader2 from '@/components/ui/Loader2'
import React from 'react'
import { useSelector } from 'react-redux'

const Organiser = () => {
  const { user } = useSelector((state) => state.auth)

  if (!user) {
    return (
      <div className='loader-container'>
        <Loader2 />
      </div>
    )
  }
  return (
    <div className='container mx-auto p-6'>
      <h2 className='text-2xl'>Your Application in Review </h2>
    </div>
  )
}

export default Organiser
