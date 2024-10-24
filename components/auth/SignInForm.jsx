'use client'

import { useState, useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser, clearAuthMessage } from '@/store/slices/authSlice'
import { signInSchema } from '@/utils/validationSchemas'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

const SignInForm = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const dispatch = useDispatch()
  const [isFormValid, setIsFormValid] = useState(false)
  const router = useRouter()
  
  // Get auth state from Redux
  const { loading, error, message, isAuthenticated } = useSelector((state) => state.auth)

  useEffect(() => {
    let timeoutId;
    
    if (message) {
      if (isAuthenticated) {
        console.log("Authentication successful:", message);
        toast.success(message)
        router.push('/')
      } else if (message === 'User not verified') {
        console.log("Email verification required:", message);
        toast.info('Please verify your email')
        router.push('/auth/verify-otp')
      } else {
        console.log("Other message:", message);
        toast.error(message)
      }
      dispatch(clearAuthMessage())
    }
    if (error) {
      console.error("Authentication error:", error);
      toast.error(error)
      dispatch(clearAuthMessage())
    }
    return () => clearTimeout(timeoutId)
  }, [message, isAuthenticated, error, dispatch, router])

  const validateForm = useCallback(() => {
    try {
      signInSchema.parse({ email, password })
      setErrors({})
      setIsFormValid(true)
    } catch (error) {
      const formattedErrors = {}
      error.errors.forEach(err => {
        formattedErrors[err.path[0]] = err.message
      })
      setErrors(formattedErrors)
      setIsFormValid(false)
    }
  }, [email, password])

  const handleChange = (e) => {
    const { id, value } = e.target
    if (id === 'email') setEmail(value)
    if (id === 'password') setPassword(value)
    validateForm()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrors({})

    try {
      const validatedData = signInSchema.parse({ email, password })
      const result = await dispatch(loginUser(validatedData)).unwrap()
      console.log("Login result:", result);
      // Redirect or show success message handled by useEffect
    } catch (error) {
      console.error("Form submission error:", error);
      if (error.errors) {
        // Zod validation error
        const formattedErrors = {}
        error.errors.forEach(err => {
          formattedErrors[err.path[0]] = err.message
        })
        setErrors(formattedErrors)
      } else {
        // API error handled by useEffect
        setErrors({ form: error.message || 'An error occurred during sign in' })
      }
    }
  }

  return (
    <div className=" flex items-center justify-center min-h-screen bg-gray-100">
      <div className="px-8 py-6 mt-4 text-left bg-white shadow-lg rounded-lg w-full max-w-md">
        <h3 className="text-2xl font-bold text-center mb-6">Sign In to Your Account</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
          </div>
          {errors.form && <p className="text-red-500 text-sm">{errors.form}</p>}
          <button 
            type="submit" 
            className={`w-full font-bold py-2 px-4 rounded ${
              isFormValid 
                ? 'bg-blue-500 hover:bg-blue-600 text-white' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            disabled={!isFormValid}
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  )
}

export default SignInForm
