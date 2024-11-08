'use client'

import { useState, useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser, clearAuthMessage } from '@/store/slices/authSlice'
import { signInSchema } from '@/utils/validationSchemas'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import ButtonBlack from '../ui/ButtonBlack'

const SignInForm = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const dispatch = useDispatch()
  const [isFormValid, setIsFormValid] = useState(false)
  const router = useRouter()

  // Get auth state from Redux
  const { loading, error, message, isAuthenticated } = useSelector(
    (state) => state.auth
  )

  const validateForm = useCallback(() => {
    try {
      signInSchema.parse({ email, password })
      setErrors({})
      setIsFormValid(true)
    } catch (error) {
      const formattedErrors = {}
      error.errors.forEach((err) => {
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

      if (result) {
        if (result.statusCode == 200) {
          console.log('Authentication successful :', result.message)
          toast.success(result.message)
          router.push('/')
        } else if (result.statusCode === 203) {
          console.log('Email verification required:', result.message)
          toast.info(result.message)
          router.push('/auth/verify-otp')
        }
      }
    } catch (error) {
      console.error('Form submission error:', error)

      // Handle error messages based on the error type
      if (error.errors) {
        // Zod validation error
        const formattedErrors = {}
        error.errors.forEach((err) => {
          formattedErrors[err.path[0]] = err.message
        })
        setErrors(formattedErrors)
      } else {
        // Handle other types of errors
        const errorMessage = error.message || 'An error occurred during sign in'
        setErrors({ form: errorMessage })
        toast.error(errorMessage)
      }

      // Handle specific authentication messages
      if (message) {
        console.log(message)
        toast.error(message)
      }
    }
  }

  return (
    <div className=' '>
      <div className=''>
        <form onSubmit={handleSubmit} className='space-y-4 py-4'>
          <div>
            <label
              htmlFor='email'
              className='block text-sm font-medium text-gray-700'
            >
              Email
            </label>
            <input
              type='email'
              id='email'
              value={email}
              onChange={handleChange}
              required
              className='w-full p-3 border rounded-lg focus:outline-none'
            />
            {errors.email && (
              <p className='text-red-500 text-sm mt-1'>{errors.email}</p>
            )}
          </div>
          <div>
            <label
              htmlFor='password'
              className='block text-sm font-medium text-gray-700'
            >
              Password
            </label>
            <input
              type='password'
              id='password'
              value={password}
              onChange={handleChange}
              required
              className='w-full p-3 border rounded-lg focus:outline-none'
            />
            {errors.password && (
              <p className='text-red-500 text-sm mt-1'>{errors.password}</p>
            )}
          </div>
          {errors.form && <p className='text-red-500 text-sm'>{errors.form}</p>}
          <ButtonBlack
            type='submit'
            className={`w-full font-bold py-2 px-4 rounded ${
              isFormValid
                ? 'bg-blue-500 hover:bg-blue-600 text-white'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
            disabled={!isFormValid}
          >
            Sign In
          </ButtonBlack>
        </form>
        <div className='text-center'>
          <Link href='/auth/send-otp' className='text-blue-500 hover:underline'>
            Forgot Password?
          </Link>
        </div>
      </div>
    </div>
  )
}

export default SignInForm
