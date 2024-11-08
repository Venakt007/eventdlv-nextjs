'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { sendOtp } from '@/store/slices/authSlice'
import ButtonBlack from '@/components/Ui/ButtonBlack'

const SendOtpForm = () => {
  const [email, setEmail] = useState('')
  const router = useRouter()
  const dispatch = useDispatch()
  const { loading } = useSelector((state) => state.auth)
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      // Wait for the sendOtp action to complete
      const resultAction = await dispatch(sendOtp({ email }))

      // Access the result of the action
      if (sendOtp.fulfilled.match(resultAction)) {
        const message = resultAction.payload.message
        toast.success(message)
        setTimeout(() => {
          router.push('/auth/reset-password') // Add a delay for better UX
        }, 1000)
      } else {
        const errorMessage = resultAction.error?.message || 'Failed to send OTP'
        toast.error(errorMessage)
      }
    } catch (error) {
      toast.error(error.message || 'Something went wrong')
    }
  }

  return (
    <form onSubmit={handleSubmit} className='text-black'>
      <div className='mb-4'>
        <input
          type='email'
          placeholder='Enter your email'
          className='w-full p-3 border rounded-lg focus:outline-none'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
        />
      </div>
      <ButtonBlack type='submit' disabled={loading}>
        {loading ? 'Sending...' : 'Send OTP'}
      </ButtonBlack>
    </form>
  )
}

export default SendOtpForm
