'use client'

import { FaArrowLeft } from 'react-icons/fa'
import googleLogo from 'assets/icons/google.svg'
import facebookLogo from 'assets/icons/Facebook.svg'
import appleLogo from 'assets/icons/apple.svg'
import SendOtpForm from '@/components/auth/SendOtpForm'
import { useRouter } from 'next/navigation' // Corrected import for Next.js navigation
import AuthLayout from '@/components/layout/AuthLayout'
import Image from 'next/image'
import withMainLayout from '@/components/layout/withMainLayout'

const ForgotPassword = () => {
  const router = useRouter() // Use Next.js router instead of useNavigate

  return (
    <AuthLayout>
      <div className='flex flex-col px-4'>
        {/* Back Button */}
        <button
          className='flex items-center text-black-600 mb-4'
          onClick={() => router.back()} // Use router.back() to navigate back
        >
          <FaArrowLeft className='mr-2' /> {/* Back Arrow Icon */}
          Back
        </button>

        {/* Header Section */}
        <div className='flex flex-col mb-8'>
          <h2 className='text-left text-3xl text-black mb-3 flex items-center'>
            Forgot Your Password?
          </h2>
          <p className='text-left text-sm text-gray-600'>
            Don't worry, it happens to all of us. Enter your email below to
            recover your password.
          </p>
        </div>

        {/* Form Section */}
        <div className='w-full max-w-md'>
          <SendOtpForm />
        </div>

        <div className=' mt-4'>
          {/* Left Line */}
          <div className='flex-grow  border-t border-gray-300'></div>

          {/* Icons */}
          <div className='flex justify-center items-center space-x-6 px-4 py-2'>
            <Image
              src={googleLogo}
              alt='Google'
              className='w-8 h-8 cursor-pointer transition-transform transform hover:scale-110'
            />
            <Image
              src={facebookLogo}
              alt='Facebook'
              className='w-8 h-8 cursor-pointer transition-transform transform hover:scale-110'
            />
            <Image
              src={appleLogo}
              alt='Apple'
              className='w-8 h-8 cursor-pointer transition-transform transform hover:scale-110'
            />
          </div>

          {/* <div className="flex-grow border-t border-gray-300"></div> */}
        </div>
      </div>
    </AuthLayout>
  )
}

export default withMainLayout(ForgotPassword)
