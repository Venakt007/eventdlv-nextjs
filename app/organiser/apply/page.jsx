'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  FaTwitter,
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaYoutube,
  FaGlobe,
} from 'react-icons/fa'
import { useSelector } from 'react-redux'
import Loader2 from '@/components/ui/Loader2'

const OrganiserApply = () => {
  const router = useRouter()
  const { user } = useSelector((state) => state.auth)

  useEffect(() => {
    const handleRouting = () => {
      if (user.userType === 'organiser') {
        toast.info('You are Already a Organiser')
        router.push('/organiser/dashboard')
      }
    }

    handleRouting()
  }, [user, router])

  if (user.userType === 'Organiser') {
    return (
      <div className='loader-container'>
        <Loader2 />
      </div>
    )
  }

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    bio: '',
    profilePhoto: null,
    socialLinks: {
      twitter: '',
      instagram: '',
      facebook: '',
      linkedin: '',
      youtube: '',
      website: '',
    },
  })

  const [preview, setPreview] = useState(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSocialLinkChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [name]: value,
      },
    }))
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    setFormData((prev) => ({
      ...prev,
      profilePhoto: file,
    }))
    setPreview(URL.createObjectURL(file))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form Data:', formData)
    // Perform form submission logic here
  }

  return (
    <div className='p-6 bg-transparent border-2 border-silver rounded-3xl font-sans'>
      <h2
        className='text-3xl font-thin text-gray-700 mb-4'
        style={{ fontFamily: 'Koulen' }}
      >
        Apply as Organizer
      </h2>
      <p className='text-gray-600 mb-4'>
        You are not an organizer yet. Create an account to Publish Event.
      </p>
      <div className='bg-white shadow-lg rounded-lg p-8 space-y-6'>
        <form
          className='space-y-6 md:grid md:grid-cols-2 gap-8'
          onSubmit={handleSubmit}
        >
          {/* Left Section */}
          <div className='space-y-4'>
            <div>
              <label className='block text-sm font-medium mb-1'>
                Organizer Name:
              </label>
              <input
                type='text'
                name='name'
                value={formData.name}
                onChange={handleInputChange}
                className='w-full border border-gray-300 rounded p-3 focus:ring focus:ring-blue-200'
                placeholder='Your name'
              />
            </div>

            <div>
              <label className='block text-sm font-medium mb-1'>Email:</label>
              <input
                type='email'
                name='email'
                value={formData.email}
                onChange={handleInputChange}
                className='w-full border border-gray-300 rounded p-3 focus:ring focus:ring-blue-200'
                placeholder='Your email'
              />
            </div>

            <div>
              <label className='block text-sm font-medium mb-1'>Phone:</label>
              <input
                type='tel'
                name='phone'
                value={formData.phone}
                onChange={handleInputChange}
                className='w-full border border-gray-300 rounded p-3 focus:ring focus:ring-blue-200'
                placeholder='Your phone number'
              />
            </div>

            <div>
              <label className='block text-sm font-medium mb-1'>Address:</label>
              <input
                type='text'
                name='address'
                value={formData.address}
                onChange={handleInputChange}
                className='w-full border border-gray-300 rounded p-3 focus:ring focus:ring-blue-200'
                placeholder='Your address'
              />
            </div>

            <div>
              <label className='block text-sm font-medium mb-1'>Bio:</label>
              <textarea
                name='bio'
                value={formData.bio}
                onChange={handleInputChange}
                className='w-full border border-gray-300 rounded p-3 focus:ring focus:ring-blue-200'
                rows='4'
                placeholder='Tell us about yourself'
              ></textarea>
            </div>

            <div>
              <label className='block text-sm font-medium mb-1'>
                Profile Photo:
              </label>
              <input
                type='file'
                className='w-full border border-gray-300 rounded p-2 focus:ring focus:ring-blue-200'
                onChange={handleImageChange}
                accept='image/*'
              />
              {preview && (
                <div className='mt-4'>
                  <p className='text-sm font-medium'>Image Preview:</p>
                  <img
                    src={preview}
                    alt='Profile Preview'
                    className='mt-2 h-32 w-32 rounded-lg object-cover'
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right Section - Social Media Links */}
          <div className='space-y-5'>
            <label className='block text-sm font-medium mb-1'>
              Social Media Links:
            </label>
            {[
              'twitter',
              'instagram',
              'facebook',
              'linkedin',
              'youtube',
              'website',
            ].map((platform) => (
              <div key={platform} className='flex items-center'>
                {React.createElement(
                  {
                    twitter: FaTwitter,
                    instagram: FaInstagram,
                    facebook: FaFacebook,
                    linkedin: FaLinkedin,
                    youtube: FaYoutube,
                    website: FaGlobe,
                  }[platform],
                  { className: 'mr-2 text-blue-500' }
                )}
                <input
                  type='text'
                  name={platform}
                  value={formData.socialLinks[platform]}
                  onChange={handleSocialLinkChange}
                  className='w-full border border-gray-300 rounded p-2'
                  placeholder={
                    platform.charAt(0).toUpperCase() + platform.slice(1)
                  }
                />
              </div>
            ))}

            <button
              type='submit'
              className='w-full py-3 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600'
            >
              Apply
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default OrganiserApply
