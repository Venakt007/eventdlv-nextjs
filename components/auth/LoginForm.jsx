'use client'

import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import { loginUser } from '@/store/slices/authSlice'
import ButtonBlack from '../ui/ButtonBlack'
import { useRouter } from 'next/navigation'
import { signInSchema } from '@/utils/formSchema'
import Loader2 from '../ui/Loader2'

const LoginForm = () => {
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(signInSchema),
    mode: 'onChange',
  })
  const { message, statusCode } = useSelector((state) => state.auth)
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const dispatch = useDispatch()

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev)
  }

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      await dispatch(loginUser(data)).unwrap()
      toast.success('Login Successful.', {
        description:
          'Welcome back! You are now logged in and can start booking events.',
      })
      router.push('/')
    } catch (error) {
      let errorMessage = 'An unexpected error occurred. Please try again later.'
      if (error.response && error.response.status === 401) {
        errorMessage =
          'Invalid credentials. Please check your email and password.'
      } else if (error.response && error.response.status === 403) {
        errorMessage =
          'Your account is not activated. Please check your email for the activation link.'
      }
      toast.error('Login Failed', {
        description: errorMessage,
      })
      console.error('Login failed:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='text-black'>
      <div className='mb-4'>
        <input
          type='email'
          placeholder='Email'
          className={`w-full p-2 border rounded-lg focus:outline-none ${
            errors.email ? 'border-red-600' : ''
          }`}
          {...register('email')}
          disabled={loading}
        />
        {errors.email && (
          <p className='text-red-600 text-sm'>{errors.email.message}</p>
        )}
      </div>
      <div className='mb-4 relative'>
        <input
          type={showPassword ? 'text' : 'password'}
          placeholder='Password'
          className={`w-full p-2 border rounded-lg focus:outline-none ${
            errors.password ? 'border-red-600' : ''
          }`}
          {...register('password')}
          disabled={loading}
        />
        <div
          className='absolute inset-y-0 right-3 flex items-center cursor-pointer'
          onClick={togglePasswordVisibility}
        >
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </div>
        {errors.password && (
          <p className='text-red-600 text-sm'>{errors.password.message}</p>
        )}
      </div>
      <div className='flex items-center justify-between mb-4'>
        <div
          className='text-right mt-2 text-sm text-[#ff8682] cursor-pointer'
          onClick={() => navigate('/auth/forgot-password')}
        >
          Forgot Password?
        </div>
        <label className='flex items-center'>
          <input type='checkbox' className='form-checkbox' disabled={loading} />
          <span className='ml-2 text-sm'>Remember Me</span>
        </label>
      </div>
      <ButtonBlack type='submit' disabled={loading || !isValid}>
        {loading ? (
          <div className='flex items-center space-x-2'>
            <Loader2 /> Loading...
          </div>
        ) : (
          'Login'
        )}
      </ButtonBlack>
    </form>
  )
}

export default LoginForm
