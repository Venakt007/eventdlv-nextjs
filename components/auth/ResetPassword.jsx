'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { resetPassword } from '@/api/auth'
import { useSelector } from 'react-redux'
import { FaArrowLeft } from 'react-icons/fa'
import ButtonBlack from '@/components/Ui/ButtonBlack'

const ResetPassword = () => {
  const [otp, setOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const router = useRouter()
  const { pendingVerificationEmail } = useSelector((state) => state.auth)
  const handleReset = async (e) => {
    e.preventDefault()
    try {
      console.log(pendingVerificationEmail)

      const response = await resetPassword({
        pendingVerificationEmail,
        otp,
        newPassword,
      })
      if (response) {
        toast.success('Password reset successfully')
        router.push('/auth/signin')
      }
    } catch (error) {
      toast.error(error.message || 'Failed to reset password')
    }
  }

  return (
    <div className=''>
      <div className=''>
        <button
          className='flex items-center text-black-600 mb-4'
          onClick={() => router.back()} // Use router.back() to navigate back
        >
          <FaArrowLeft className='mr-2' /> {/* Back Arrow Icon */}
          Back
        </button>

        {/* Header Section */}
        <div className='flex flex-col mb-2'>
          <h2 className='text-left text-2xl text-black mb-3 flex items-center'>
            Check Your Email
          </h2>
        </div>
        <form onSubmit={handleReset} className='space-y-4'>
          <div>
            <label
              htmlFor='otp'
              className='block text-sm font-medium text-gray-700'
            >
              OTP
            </label>
            <input
              type='text'
              id='otp'
              placeholder='Enter OTP'
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
              className='w-full p-3 border rounded-lg focus:outline-none'
            />
          </div>
          <div>
            <label
              htmlFor='newPassword'
              className='block text-sm font-medium text-gray-700'
            >
              New Password
            </label>
            <input
              type='password'
              id='newPassword'
              placeholder='New Password'
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              className='w-full p-3 border rounded-lg focus:outline-none'
            />
          </div>
          <ButtonBlack
            type='submit'
            className='w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded'
          >
            Reset Password
          </ButtonBlack>
        </form>
      </div>
    </div>
  )
}

export default ResetPassword
