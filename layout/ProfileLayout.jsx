'use client'

import UserSidebar from '@/components/layout/sidebar/UserSidebar'
import { useSelector } from 'react-redux'
import profileIcon from '@/assets/profile/profile-pic.png'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { FaArrowLeft } from 'react-icons/fa'

const ProfileLayout = ({ children }) => {
  const user = useSelector((state) => state.auth.user)
  const router = useRouter()
  const styling = {
    backgroundImage: `url('https://res.cloudinary.com/dphwk3hos/image/upload/v1727170489/pexels-pixabay-531880_hujubk.jpg')`,
  }
  return (
    <div className='px-4 pt-5 md:px-10 font-sans font-semibold'>
      <button
        className='flex items-center text-black-600 mb-4'
        onClick={() => router.push('/')}
      >
        <FaArrowLeft className='mr-2' />
        Home
      </button>
      <div
        className='relative h-48 mb-10 bg-cover bg-center rounded-lg'
        style={styling}
      >
        {/* Profile Picture */}
        <div className='absolute -bottom-12 left-8'>
          <Image
            src={profileIcon}
            alt='Profile'
            width={96}
            height={96}
            className='w-24 h-24 rounded-full border-4 border-white shadow-lg'
          />
        </div>
        {/* User Name */}
        <div className='absolute bottom-4 left-36 text-white'>
          <h1 className='text-3xl font-sans font-semibold'>
            {user ? user.fullName : 'User Name'}
          </h1>
        </div>
      </div>

      <div className='flex mt-18'>
        {/* Left Side Navbar for User Profile */}
        <UserSidebar />

        {/* Right Content */}
        <div className='flex-1 h-full'>
          <div>{children}</div>
        </div>
      </div>
    </div>
  )
}

export default ProfileLayout
