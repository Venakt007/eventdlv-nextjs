'use client'

import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { clearAuthMessage, verifyOTP } from '@/store/slices/authSlice'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import ButtonBlack from '@/components/ui/ButtonBlack'
import { otpSchema } from '@/utils/validationSchemas'

const VerifyOTP = () => {
  const [otp, setOTP] = useState('')
  const [isOtpValid, setIsOtpValid] = useState(false) // Track OTP validity
  const dispatch = useDispatch()
  const router = useRouter()
  const { loading, message, isAuthenticated, pendingVerificationEmail } =
    useSelector((state) => state.auth)

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/')
    }
    if (message) {
      console.log(message)
      toast.success(message)
      dispatch(clearAuthMessage())
    }
  }, [message, isAuthenticated])

  const validateOtp = (value) => {
    try {
      otpSchema.parse({ otp: value }) // Validate the input
      setIsOtpValid(true)
    } catch {
      setIsOtpValid(false)
    }
  }

  const handleOtpChange = (e) => {
    const value = e.target.value
    setOTP(value)
    validateOtp(value) // Validate on each input change
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      otpSchema.parse({ otp }) // Final validation before submission
      await dispatch(
        verifyOTP({ email: pendingVerificationEmail, otp })
      ).unwrap()
    } catch (error) {
      if (error) {
        toast.error(error)
      } else {
        toast.error('An error occurred. Please try again.')
      }
    }
  }

  return (
    <div className=''>
      <h3 className='text-2xl font-bold text-center mb-6'>Verify Your Email</h3>
      <form onSubmit={handleSubmit} className='space-y-4'>
        <div>
          <input
            type='number'
            id='otp'
            placeholder='Enter OTP'
            value={otp}
            onChange={handleOtpChange}
            required
            maxLength={6}
            className='w-full p-3 border rounded-lg focus:outline-none'
          />
        </div>
        <ButtonBlack
          type='submit'
          className={`w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded ${
            !isOtpValid ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : ''
          }`}
          disabled={!isOtpValid || loading} // Disable when OTP is invalid or loading
        >
          {loading ? 'Verifying...' : 'Verify OTP'}
        </ButtonBlack>
      </form>
    </div>
  )
}

export default VerifyOTP
