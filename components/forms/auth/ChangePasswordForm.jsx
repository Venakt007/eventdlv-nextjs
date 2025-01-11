'use client'
import React, { useState } from 'react'
import { changePassword } from '@/api/auth'
import { toast } from 'sonner'
import ButtonBlack from '@/components/ui/ButtonBlack'

const ChangePasswordForm = () => {
  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const response = await changePassword({ oldPassword, newPassword })
      toast.success(response.message)
      setOldPassword('')
      setNewPassword('')
    } catch (error) {
      toast.error(error.response.data.message)
    }
  }

  return (
    <div className='p-6 font-sans bg-transparent border-2 border-silver rounded-3xl'>
      <h2
        className='text-3xl font-thin text-gray-700 mb-4'
        style={{ fontFamily: 'Koulen' }}
      >
        Change Password
      </h2>
      <div className='bg-white shadow-lg rounded-lg p-8 space-y-6 md:space-y-0 md:grid md:grid-cols-2 gap-8'>
        <form onSubmit={handleSubmit} className=''>
          <div className='mb-4'>
            <label className='block text-gray-700 text-sm font-bold mb-2'>
              Old Password
            </label>
            <input
              type='password'
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              required
              className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
            />
          </div>
          <div className='mb-4'>
            <label className='block text-gray-700 text-sm font-bold mb-2'>
              New Password
            </label>
            <input
              type='password'
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
            />
          </div>
          <ButtonBlack
            type='submit'
            className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline'
          >
            Change Password
          </ButtonBlack>
        </form>
      </div>
    </div>
  )
}

export default ChangePasswordForm
