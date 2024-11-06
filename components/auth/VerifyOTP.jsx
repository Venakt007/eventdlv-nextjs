'use client'

import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { verifyOTP, clearAuthMessage } from '@/store/slices/authSlice'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

const VerifyOTP = () => {
  const [otp, setOTP] = useState('')
  const dispatch = useDispatch()
  const router = useRouter()
  const { loading, error, message, isAuthenticated, user ,pendingVerificationEmail} = useSelector((state) => state.auth)
    
  useEffect(() => {
    // Move any browser-only code here
    let timeoutId;

    if (isAuthenticated) {
      timeoutId = setTimeout(() => router.push('/'), 0)
    }

    if (message) {
      toast.success(message)
      dispatch(clearAuthMessage())
    }

    if (error) {
      toast.error(error)
      dispatch(clearAuthMessage())
    }

    return () => {
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [isAuthenticated, message, error, dispatch, router])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (otp.length !== 6) {
      toast.error('Please enter a valid 6-digit OTP')
      return
    }
    try {
      await dispatch(verifyOTP({ email: pendingVerificationEmail, otp })).unwrap()
    } catch (error) {
      console.error('OTP verification failed:', error)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="px-8 py-6 mt-4 text-left bg-white shadow-lg rounded-lg w-full max-w-md">
        <h3 className="text-2xl font-bold text-center mb-6">Verify Your Email</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="otp" className="block text-sm font-medium text-gray-700">Enter OTP</label>
            <input
              type="text"
              id="otp"
              value={otp}
              onChange={(e) => setOTP(e.target.value)}
              required
              maxLength={6}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
            disabled={loading}
          >
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default VerifyOTP
