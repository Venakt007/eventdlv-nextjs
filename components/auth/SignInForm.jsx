'use client'

import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser, clearAuthMessage } from '@/store/slices/authSlice'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import ButtonBlack from '@/components/ui/ButtonBlack'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { signInSchema } from '@/utils/formSchema'

const SignInForm = () => {
  const router = useRouter()
  const dispatch = useDispatch()

  const { loading, message, statusCode } = useSelector((state) => state.auth)

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    setValue, // To manually set form values if needed
    reset, // If you want to reset form manually
  } = useForm({
    resolver: zodResolver(signInSchema),
    mode: 'onChange',
  })

  useEffect(() => {
    if (message) {
      if (statusCode === 200) {
        toast.success(message)
        dispatch(clearAuthMessage())
        router.push('/')
      } else if (statusCode === 203) {
        toast.info(message)
        dispatch(clearAuthMessage())
        router.push('/auth/verify-otp')
      }
    }
  }, [message, statusCode, dispatch, router])

  const onSubmit = async (data, e) => {
    e.preventDefault()
    try {
      await dispatch(loginUser(data)).unwrap()
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div className=''>
      <form onSubmit={handleSubmit(onSubmit)} className='space-y-4 py-4'>
        <div>
          <input
            type='email'
            id='email'
            placeholder='Email'
            {...register('email')} // Register input for email
            className='w-full p-3 border rounded-lg focus:outline-none'
          />
          {errors.email && (
            <p className='text-red-500 text-sm mt-1'>{errors.email.message}</p>
          )}
        </div>
        <div>
          <input
            type='password'
            id='password'
            placeholder='Password'
            {...register('password')} // Register input for password
            className='w-full p-3 border rounded-lg focus:outline-none'
          />
          {errors.password && (
            <p className='text-red-500 text-sm mt-1'>
              {errors.password.message}
            </p>
          )}
        </div>
        <ButtonBlack
          type='submit'
          className={`w-full font-bold py-2 px-4 rounded ${
            loading
              ? 'bg-blue-500 hover:bg-blue-600 text-white'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
          disabled={loading || !isValid}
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
