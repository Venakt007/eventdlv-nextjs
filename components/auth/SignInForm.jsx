'use client'

import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser, clearAuthMessage } from '@/store/slices/authSlice'
import { signInSchema } from '@/utils/validationSchemas'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import ButtonBlack from '@/components/ui/ButtonBlack'

const SignInForm = () => {
  const router = useRouter()
  const dispatch = useDispatch()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({}) // Track touched fields
  const [isFormValid, setIsFormValid] = useState(false)
  const { loading, message, statusCode } = useSelector((state) => state.auth)

  useEffect(() => {
    if (message) {
      if (statusCode === 200) {
        toast.success(message)
        router.push('/')
        dispatch(clearAuthMessage())
      } else if (statusCode === 203) {
        toast.info(message)
        router.push('/auth/verify-otp')
        dispatch(clearAuthMessage())
      }
    }
  }, [message, statusCode])

  const validateField = (field, value) => {
    try {
      signInSchema
        .pick({ [field]: signInSchema.shape[field] })
        .parse({ [field]: value })
      setErrors((prevErrors) => ({ ...prevErrors, [field]: null }))
    } catch (error) {
      const fieldError = error.errors.find((err) => err.path[0] === field)
      if (fieldError) {
        setErrors((prevErrors) => ({
          ...prevErrors,
          [field]: fieldError.message,
        }))
      }
    }
  }

  const handleBlur = (e) => {
    const { id, value } = e.target
    setTouched((prev) => ({ ...prev, [id]: true }))
    validateField(id, value)
  }

  const handleChange = (e) => {
    const { id, value } = e.target

    if (id === 'email') setEmail(value)
    if (id === 'password') setPassword(value)

    try {
      signInSchema.pick({ [id]: signInSchema.shape[id] }).parse({ [id]: value })
      setErrors((prevErrors) => ({ ...prevErrors, [id]: null }))
    } catch {}
    try {
      signInSchema.parse({
        email: id === 'email' ? value : email,
        password: id === 'password' ? value : password,
      })
      setIsFormValid(true)
    } catch {
      setIsFormValid(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const validatedData = signInSchema.parse({ email, password })
      const result = await dispatch(loginUser(validatedData)).unwrap()
    } catch (error) {
      toast.error(error.message)
      dispatch(clearAuthMessage())
    }
  }

  return (
    <div className=''>
      <form onSubmit={handleSubmit} className='space-y-4 py-4'>
        <div>
          <input
            type='email'
            id='email'
            placeholder='Enter email'
            value={email}
            onChange={handleChange}
            onBlur={handleBlur} // Trigger validation on blur
            required
            className='w-full p-3 border rounded-lg focus:outline-none'
          />
          {touched.email &&
            errors.email && ( // Show error if field is touched
              <p className='text-red-500 text-sm mt-1'>{errors.email}</p>
            )}
        </div>
        <div>
          <input
            type='password'
            id='password'
            placeholder='Enter password'
            value={password}
            onChange={handleChange}
            onBlur={handleBlur} // Trigger validation on blur
            required
            className='w-full p-3 border rounded-lg focus:outline-none'
          />
          {touched.password &&
            errors.password && ( // Show error if field is touched
              <p className='text-red-500 text-sm mt-1'>{errors.password}</p>
            )}
        </div>
        <ButtonBlack
          type='submit'
          className={`w-full font-bold py-2 px-4 rounded ${
            isFormValid
              ? 'bg-blue-500 hover:bg-blue-600 text-white'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
          disabled={!isFormValid || loading}
        >
          {loading ? 'Signing In...' : 'Sign In'}
        </ButtonBlack>
      </form>
      <div className='text-center'>
        <Link href='/auth/send-otp' className='text-blue-500 hover:underline'>
          Forgot Password?
        </Link>
      </div>
    </div>
  )
}

export default SignInForm
