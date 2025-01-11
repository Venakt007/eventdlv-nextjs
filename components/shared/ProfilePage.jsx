'use client'
import React from 'react'
import { useSelector } from 'react-redux'

const ProfilePage = () => {
  const user = useSelector((state) => state.auth.user)

  return (
    <div className='p-6 font-sans bg-transparent border-2 border-silver rounded-3xl'>
      <h2
        className='text-3xl font-thin text-gray-700 mb-4'
        style={{ fontFamily: 'Koulen' }}
      >
        Personal Info
      </h2>
      <div className='bg-white shadow-lg rounded-lg p-8 space-y-6 md:space-y-0 md:grid md:grid-cols-2 gap-8'>
        {/* Right Column: Personal Information */}
        <div>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            {/* First Name and Last Name */}
            <div className='flex flex-col'>
              <label className='font-semibold'>First Name</label>
              <input
                type='text'
                value={user?.fullName || ''}
                readOnly
                className='border border-gray-300 rounded-md p-2 bg-white'
              />
            </div>

            {/* Phone and Email */}
            <div className='flex flex-col'>
              <label className='font-semibold'>Phone</label>
              <input
                type='text'
                value={user?.phone || 'Not provided'}
                readOnly
                className='border border-gray-300 rounded-md p-2 bg-white'
              />
            </div>
            <div className='flex flex-col'>
              <label className='font-semibold'>Email</label>
              <input
                type='text'
                value={user?.email || ''}
                readOnly
                className='border border-gray-300 rounded-md p-2 bg-white'
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage
