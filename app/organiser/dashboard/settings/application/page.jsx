'use client'

import Loader2 from '@/components/ui/Loader2'
import React from 'react'
import { useSelector } from 'react-redux'
import { FaCheckCircle, FaHourglassHalf } from 'react-icons/fa'

const ApplicationStatus = () => {
  const { user } = useSelector((state) => state.auth)

  if (!user) {
    return (
      <div className='flex items-center justify-center min-h-screen'>
        <Loader2 />
      </div>
    )
  }

  // Determine progress based on user's organizer status
  const isOrganiser = user?.userType === 'organiser'
  const status = isOrganiser ? 'completed' : 'in_review'

  return (
    <div className=' mx-auto p-6'>
      <h2 className='text-2xl font-thin mb-6'>Your Application Status</h2>

      <div className='flex items-center justify-between font-thin '>
        {/* Step 1: Applied */}
        <div className='flex flex-col items-center'>
          <FaCheckCircle className='text-green-500 text-3xl' />
          <p className='mt-2 text-sm font-medium'>Applied</p>
        </div>

        {/* Connector */}
        <div className='flex-1 h-1 bg-green-500 mx-2'></div>

        {/* Step 2: In Review */}
        <div className='flex flex-col items-center'>
          {status !== 'completed' ? (
            <FaHourglassHalf className='text-yellow-500 text-3xl' />
          ) : (
            <FaCheckCircle className='text-green-500 text-3xl' />
          )}
          <p className='mt-2 text-sm font-medium'>In Review</p>
        </div>

        {/* Connector */}
        <div
          className={`flex-1 h-1 mx-2 ${
            status === 'completed' ? 'bg-green-500' : 'bg-gray-300'
          }`}
        ></div>

        {/* Step 3: Completed */}
        <div className='flex flex-col items-center'>
          {status === 'completed' ? (
            <FaCheckCircle className='text-green-500 text-3xl' />
          ) : (
            <FaHourglassHalf className='text-gray-300 text-3xl' />
          )}
          <p className='mt-2 text-sm font-medium'>Completed</p>
        </div>
      </div>
    </div>
  )
}

export default ApplicationStatus
