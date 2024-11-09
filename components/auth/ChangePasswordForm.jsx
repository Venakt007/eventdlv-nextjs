import React, { useState } from 'react'
import { changePassword } from '@/api/auth'
import { toast } from 'sonner'

const ChangePasswordForm = () => {
  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault() // Prevent default form submission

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
    <form
      onSubmit={handleSubmit}
      className='bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4'
    >
      <h2 className='text-2xl font-semibold mb-4'>Change Password</h2>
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
      <button
        type='submit'
        className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline'
      >
        Change Password
      </button>
    </form>
  )
}

export default ChangePasswordForm
