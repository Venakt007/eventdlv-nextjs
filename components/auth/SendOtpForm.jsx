'use client'

import React, { useState, useEffect } from 'react' // Added useEffect
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { useDispatch, useSelector } from 'react-redux'
import { clearAuthMessage, sendOtp } from '@/store/slices/authSlice'
import { sendOtpSchema } from '@/utils/validationSchemas'
import ButtonBlack from '@/components/ui/ButtonBlack'

const SendOtpForm = () => {
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState(false)
  const router = useRouter()
  const dispatch = useDispatch()
  const { loading, message, statusCode } = useSelector((state) => state.auth)

  const isFormValid = email && !errors.email // Form is valid if there's an email and no error

  useEffect(() => {
    if (message) {
      if (statusCode === 202) {
        toast.success(message)
        router.push('/auth/reset-password')
        dispatch(clearAuthMessage())
      }
    }
  }, [message, statusCode, dispatch, router])

  const handleBlur = () => {
    try {
      sendOtpSchema.parse({ email })
      setErrors((prev) => ({ ...prev, email: null }))
    } catch (err) {
      const errorMessage = err.errors?.find(
        (e) => e.path[0] === 'email'
      )?.message
      setErrors((prev) => ({ ...prev, email: errorMessage }))
    }
    setTouched(true)
  }

  const handleChange = (e) => {
    const value = e.target.value
    setEmail(value)
    try {
      sendOtpSchema.parse({ email: value })
      setErrors((prev) => ({ ...prev, email: null }))
    } catch {
      // No need to do anything, errors will be handled in handleBlur
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setTouched(true)
    try {
      sendOtpSchema.parse({ email })
      const resultAction = await dispatch(sendOtp({ email }))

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
    } catch (err) {
      toast.error(err.message || 'Server Error')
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
          onChange={handleChange}
          onBlur={handleBlur}
          disabled={loading}
        />
        {touched && errors.email && (
          <p className='text-red-500 text-sm mt-1'>{errors.email}</p>
        )}
      </div>
      <ButtonBlack type='submit' disabled={!isFormValid || loading}>
        {loading ? 'Sending...' : 'Send OTP'}
      </ButtonBlack>
    </form>
  )
}

export default SendOtpForm
