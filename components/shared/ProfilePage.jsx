'use client'
import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { changeAvatar } from '@/store/slices/authSlice'
import profileIcon from '@/assets/profile/profile-pic.png'
import { CldImage } from 'next-cloudinary'
import { toast } from 'sonner'

const ProfilePage = () => {
  const user = useSelector((state) => state.auth.user)
  const { loading } = useSelector((state) => state.auth)

  const dispatch = useDispatch()
  const [selectedFile, setSelectedFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)

  // Handle file selection and preview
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
        toast.error(error.message || 'Failed to change avatar') // Show
      }
    }
  }

  return (
    <div className='p-6 font-sans bg-transparent border-2 border-silver rounded-3xl'>
      <h2
        className='text-3xl font-thin text-gray-700 mb-4'
        style={{ fontFamily: 'Koulen' }}
      >
        Personal Info
      </h2>
      <div className='bg-white shadow-lg rounded-lg p-8 space-y-6 md:space-y-0 md:grid md:grid-cols-2 gap-8'>
        {/* Left Column: Profile Photo */}
        <div className='flex flex-col items-center'>
          {previewUrl ? (
            <img
              src={previewUrl}
              alt='Selected'
              className='w-32 h-32 rounded-full mb-4 shadow-inner'
            />
          ) : user?.avatar ? (
            <CldImage
              className='profile-image'
              width='96'
              height='96'
              src={user.avatar}
              alt='Profile Avatar'
            />
          ) : (
            <div className='w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center mb-4 shadow-inner'>
              <CldImage
                className='profile-image'
                width='96'
                height='96'
                src={profileIcon}
                alt='Default Profile Icon'
              />
            </div>
          )}
          <div className='flex flex-col items-center space-y-4'>
            {/* Stylish File Input */}
            <label className='w-full flex items-center justify-center bg-gradient-to-r from-gray-500 to-gray-500 text-white rounded-lg shadow-lg tracking-wide uppercase border border-transparent cursor-pointer hover:bg-gray-600 transition-colors duration-300 py-2 px-3'>
              <svg
                className='w-6 h-6 mr-2'
                fill='currentColor'
                xmlns='http://www.w3.org/2000/svg'
                viewBox='0 0 20 20'
              >
                <path d='M16.88 6.1a3.07 3.07 0 0 1 .86 2.18c0 .82-.32 1.6-.88 2.17l-4.29 4.3a3.09 3.09 0 0 1-4.36 0l-4.3-4.3a3.09 3.09 0 0 1 0-4.36l4.29-4.29A3.09 3.09 0 0 1 12 2.06c.82 0 1.6.32 2.18.87l2.7 2.7zm-2.47-1.3a1.5 1.5 0 0 0-2.12 0l-4.3 4.3a1.5 1.5 0 0 0 0 2.12l4.29 4.3a1.5 1.5 0 0 0 2.13 0l4.29-4.3a1.5 1.5 0 0 0 0-2.12l-4.3-4.3z' />
              </svg>
              <span className='text-base leading-normal'>Select an image</span>
              <input
                type='file'
                accept='image/*'
                onChange={handleFileChange}
                className='hidden'
              />
            </label>

            {/* Upload Button */}
            <button
              onClick={handleUpload}
              disabled={!selectedFile || loading}
              className={`bg-blue-500 text-white px-6 py-2 rounded-lg shadow-md transition-transform transform focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 hover:scale-105 ${
                !selectedFile
                  ? 'cursor-not-allowed opacity-50'
                  : 'hover:bg-blue-600'
              }`}
            >
              {loading ? 'Uploading...' : 'Upload Photo'}
            </button>
          </div>
        </div>

        {/* Right Column: Personal Information */}
        <div>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            {/* First Name and Last Name */}
            <div className='flex flex-col'>
              <label className='font-semibold'>First Name</label>
              <input
                type='text'
                value={user?.fullName || ''}
                readOnly
                className='border border-gray-300 rounded-md p-2 bg-white'
              />
            </div>

            {/* Phone and Email */}
            <div className='flex flex-col'>
              <label className='font-semibold'>Phone</label>
              <input
                type='text'
                value={user?.phone || 'Not provided'}
                readOnly
                className='border border-gray-300 rounded-md p-2 bg-white'
              />
            </div>
            <div className='flex flex-col'>
              <label className='font-semibold'>Email</label>
              <input
                type='text'
                value={user?.email || ''}
                readOnly
                className='border border-gray-300 rounded-md p-2 bg-white'
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage
