'use client'
import UserSidebar from '@/components/layout/sidebar/UserSidebar'
import { useSelector, useDispatch } from 'react-redux'
import profileIcon from '@/assets/profile/profile-pic.png'
import { useRouter } from 'next/navigation'
import { FaArrowLeft } from 'react-icons/fa'
import Loader2 from '@/components/ui/Loader2'
import { CldImage } from 'next-cloudinary'
import { Suspense, useState } from 'react'
import withAuth from '@/hooks/withAuth'
import { toast } from 'sonner'
import { changeAvatar } from '@/store/slices/authSlice'
import ButtonBlack from '@/components/ui/ButtonBlack'
import { FaEdit } from 'react-icons/fa'

const ProfileLayout = ({ children }) => {
  const user = useSelector((state) => state.auth.user)
  const { loading } = useSelector((state) => state.auth)
  const router = useRouter()
  const dispatch = useDispatch()

  const [selectedFile, setSelectedFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)

  // Handle file selection
  const handleFileChange = (event) => {
    const file = event.target.files[0]
    if (file) {
      setSelectedFile(file)
      setPreviewUrl(URL.createObjectURL(file))
    }
  }

  // Handle file upload
  const handleUpload = async () => {
    if (selectedFile) {
      try {
        await dispatch(changeAvatar({ file: selectedFile })).unwrap()
        toast.success('Avatar changed successfully!')
      } catch (error) {
        toast.error(error.message || 'Failed to change avatar')
      }
    }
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
        <div className='profile-picture group'>
          <label className='relative'>
            {previewUrl ? (
              <img
                src={previewUrl}
                alt='Selected Profile Avatar'
                className='rounded-full w-24 h-24 shadow-md'
              />
            ) : (
              <CldImage
                className='profile-image rounded-full w-24 h-24 shadow-md'
                width='96'
                height='96'
                src={user?.avatar || profileIcon}
                alt={user?.avatar}
              />
            )}
            {/* Edit Icon */}
            {/* Edit Icon */}
            <span className='absolute bottom-2 right-2 bg-blue-600 text-white p-1 rounded-full shadow-lg group-hover:scale-110 transition-transform duration-300'>
              <FaEdit className='w-4 h-4' />
            </span>
            <input
              type='file'
              accept='image/*'
              onChange={handleFileChange}
              className='hidden'
            />
          </label>
        </div>

        <div className='user-name'>
          <h1>{user?.fullName || 'User Name'}</h1>
        </div>
      </div>

      {/* Upload Button */}
      {previewUrl && (
        <ButtonBlack
          onClick={handleUpload}
          disabled={!selectedFile || loading}
          className={`bg-blue-500 text-white px-6 py-2 rounded-lg shadow-md transition-transform transform focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 hover:scale-105 ${
            !selectedFile
              ? 'cursor-not-allowed opacity-50'
              : 'hover:bg-blue-600'
          } mt-4`}
        >
          {loading ? 'Uploading...' : 'Upload Photo'}
        </ButtonBlack>
      )}

      <div className='content-wrapper'>
        <UserSidebar />
        <Suspense fallback={<Loader2 />}>
          <div className='main-content'>{children}</div>
        </Suspense>
      </div>
    </div>
  )
}

export default withAuth(ProfileLayout)
