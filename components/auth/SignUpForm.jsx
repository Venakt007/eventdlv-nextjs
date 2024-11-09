'use client'

import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useDispatch, useSelector } from 'react-redux'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { signupUser } from '@/store/slices/authSlice'
import { signUpSchema } from '@/utils/formSchema'
import ButtonBlack from '@/components/ui/ButtonBlack'

const SignUpForm = () => {
  const dispatch = useDispatch()
  const router = useRouter()
  const { loading, message, statusCode } = useSelector((state) => state.auth)

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    trigger,
  } = useForm({
    resolver: zodResolver(signUpSchema),
    mode: 'onChange',
  })

  useEffect(() => {
    if (message && statusCode === 201) {
      toast.success(message)
      router.push('/auth/verify-otp')
    }
  }, [message, statusCode])

  const onSubmit = async (data) => {
    try {
      await dispatch(signupUser(data)).unwrap()
    } catch (error) {
      toast.error(error.message || 'An error occurred during signup')
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className='space-y-4 py-4'>
        <div>
          <input
            type='text'
            placeholder='Full Name'
            {...register('fullName')}
            onBlur={() => trigger('fullName')} // Manually trigger validation on blur
            className='w-full p-3 border rounded-lg focus:outline-none'
          />
          {errors.fullName && (
            <p className='text-red-500 text-sm mt-1'>
              {errors.fullName.message}
            </p>
          )}
        </div>
        <div>
          <input
            type='email'
            placeholder='Email'
            {...register('email')}
            onBlur={() => trigger('email')}
            className='w-full p-3 border rounded-lg focus:outline-none'
          />
          {errors.email && (
            <p className='text-red-500 text-sm mt-1'>{errors.email.message}</p>
          )}
        </div>
        <div>
          <input
            type='tel'
            placeholder='Phone Number'
            {...register('phone')}
            onBlur={() => trigger('phone')}
            className='w-full p-3 border rounded-lg focus:outline-none'
          />
          {errors.phone && (
            <p className='text-red-500 text-sm mt-1'>{errors.phone.message}</p>
          )}
        </div>
        <div>
          <input
            type='password'
            placeholder='Password'
            {...register('password')}
            onBlur={() => trigger('password')}
            className='w-full p-3 border rounded-lg focus:outline-none'
          />
          {errors.password && (
            <p className='text-red-500 text-sm mt-1'>
              {errors.password.message}
            </p>
          )}
        </div>
        <div>
          <input
            type='password'
            placeholder='Confirm Password'
            {...register('confirmPassword')}
            onBlur={() => trigger('confirmPassword')}
            className='w-full p-3 border rounded-lg focus:outline-none'
          />
          {errors.confirmPassword && (
            <p className='text-red-500 text-sm mt-1'>
              {errors.confirmPassword.message}
            </p>
          )}
        </div>
        <div>
          <select
            {...register('gender')}
            className='w-full p-3 border rounded-lg focus:outline-none'
            defaultValue=''
          >
            <option value='' disabled>
              Select Gender
            </option>
            <option value='male'>Male</option>
            <option value='female'>Female</option>
            <option value='other'>Other</option>
          </select>
          {errors.gender && (
            <p className='text-red-500 text-sm mt-1'>{errors.gender.message}</p>
          )}
        </div>
        <ButtonBlack
          type='submit'
          className={`w-full font-bold py-2 px-4 rounded ${
            isValid
              ? 'bg-blue-500 hover:bg-blue-600 text-white'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
          disabled={!isValid || loading}
        >
          {loading ? 'Signing Up...' : 'Sign Up'}
        </ButtonBlack>
      </form>
    </div>
  )
}

export default SignUpForm
