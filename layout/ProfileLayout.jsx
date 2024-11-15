'use client'
import UserSidebar from '@/components/layout/sidebar/UserSidebar'
import { useSelector } from 'react-redux'
import profileIcon from '@/assets/profile/profile-pic.png'
import { useRouter } from 'next/navigation'
import { FaArrowLeft } from 'react-icons/fa'
import Loader2 from '@/components/ui/Loader2'
import { CldImage } from 'next-cloudinary'

const ProfileLayout = ({ children }) => {
  const user = useSelector((state) => state.auth.user)
  const router = useRouter()

  const { currentLoading } = useSelector((state) => state.auth)

  if (currentLoading) {
    return (
      <div className='loader-container'>
        <Loader2 />
      </div>
    )
  }

  const styling = {
    backgroundImage: `url('https://res.cloudinary.com/dphwk3hos/image/upload/v1727170489/pexels-pixabay-531880_hujubk.jpg')`,
  }

  return (
    <div className='profile-layout'>
      <button className='back-button' onClick={() => router.push('/')}>
        <FaArrowLeft className='back-icon' />
        Home
      </button>

      {/* Top Section */}
      <div className='top-section' style={styling}>
        {/* Profile Picture */}
        <div className='profile-picture'>
          <CldImage
            className='profile-image'
            width='96'
            height='96'
            src={user ? user.avatar : profileIcon}
            alt={user ? user.avatar : profileIcon}
          />
        </div>

        {/* User Name */}
        <div className='user-name'>
          <h1>{user ? user.fullName : 'User Name'}</h1>
        </div>
      </div>

      <div className='content-wrapper'>
        {/* Left Side Navbar for User Profile */}
        <UserSidebar />

        {/* Right Content */}
        <div className='main-content'>{children}</div>
      </div>
    </div>
  )
}

export default ProfileLayout
