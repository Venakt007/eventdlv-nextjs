'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import bgImage from 'assets/bg-images/cover1.png'
import withMainLayout from '@/components/layout/withMainLayout'
import Loader4 from '@/components/ui/Loading4'

const AuthLayout = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className='flex items-center justify-center min-h-screen'>
        <Loader4 />
      </div>
    )
  }

  return (
    <div className='relative min-h-screen flex items-center justify-center p-5 font-sans font-semibold'>
      {/* Background Image */}
      <Image
        src={bgImage}
        alt='Background'
        fill
        className='absolute top-0 left-0 z-0 object-cover'
      />

      {/* Semi-transparent overlay */}
      <div
        className='absolute top-0 left-0 w-full h-full'
        style={{ backgroundColor: 'white', opacity: 0.8 }}
      ></div>

      {/* Content Container */}
      <div
        className='bg-white w-full max-w-lg p-10 shadow-lg relative z-10'
        style={{ borderRadius: '77px' }}
      >
        {children}
      </div>
    </div>
  )
}

export default withMainLayout(AuthLayout)
