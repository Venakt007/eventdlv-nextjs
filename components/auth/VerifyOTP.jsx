'use client'

import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { verifyOTP } from '@/store/slices/authSlice'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import ButtonBlack from '@/components/Ui/ButtonBlack'

const VerifyOTP = () => {
  const [otp, setOTP] = useState('')
  const dispatch = useDispatch()
  const router = useRouter()
  const { loading, error, message, isAuthenticated, pendingVerificationEmail } =
    useSelector((state) => state.auth)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (otp.length !== 6) {
      toast.error('Please enter a valid 6-digit OTP')
      return
    }
    try {
      await dispatch(
        verifyOTP({ email: pendingVerificationEmail, otp })
      ).unwrap()

      if (isAuthenticated) {
        router.push('/')
      }

      if (message) {
        console.log(message)
        toast.success(message)
      }
    } catch (error) {
      console.error('OTP verification failed:', error)
      if (message) {
        console.log(message)
        toast.success(message)
      }
    }
  }

  return (
    <div className=''>
      <h3 className='text-2xl font-bold text-center mb-6'>Verify Your Email</h3>
      <form onSubmit={handleSubmit} className='space-y-4'>
        <div>
          <input
            type='text'
            id='otp'
            placeholder='Enter OTP'
            value={otp}
            onChange={(e) => setOTP(e.target.value)}
            required
            maxLength={6}
            className='w-full p-3 border rounded-lg focus:outline-none'
          />
        </div>
        <ButtonBlack
          type='submit'
          className='w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded'
          disabled={loading}
        >
          {loading ? 'Verifying...' : 'Verify OTP'}
        </ButtonBlack>
      </form>
    </div>
  )
}

export default VerifyOTP
