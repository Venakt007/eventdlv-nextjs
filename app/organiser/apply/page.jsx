'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { useSelector } from 'react-redux'
import { toast } from 'sonner'
import {
  FaTwitter,
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaYoutube,
  FaGlobe,
} from 'react-icons/fa'
import Loader2 from '@/components/ui/Loader2'
import { organiserApplyFormResolver } from '@/utils/formSchema'
import { useApplyOrganiser } from '@/api/react-query/queries'
import ButtonBlack from '@/components/ui/ButtonBlack'

const OrganiserApply = () => {
  const router = useRouter()
  const { user } = useSelector((state) => state.auth)
  const [preview, setPreview] = useState(null)

  // Use the mutation hook
  const applyOrganiserMutation = useApplyOrganiser()

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    setValue,
    trigger,
    reset,
    clearErrors,
  } = useForm({
    resolver: organiserApplyFormResolver,
    mode: 'onChange',
    defaultValues: {
      fullName: user?.fullName || '',
      email: user?.email || '',
      phone: '',
      address: '',
      bio: '',
      organiserLogo: null,
      socialLinks: {
        twitter: '',
        instagram: '',
        facebook: '',
        linkedin: '',
        youtube: '',
        website: '',
      },
    },
  })

  useEffect(() => {
    const handleRouting = () => {
      if (user.userType === 'organiser') {
        toast.info('You are Already an Organiser')
        router.push('/organiser/dashboard')
      }
      if (user.userType === 'orgInreview') {
        toast.info('Your Application is under review')
        router.push('/organiser/dashboard/settings/application')
      }
    }

    handleRouting()
  }, [user, router])

  useEffect(() => {
    if (applyOrganiserMutation.isSuccess) {
      router.push('/organiser/dashboard/settings/application')
      reset()
    }
  }, [applyOrganiserMutation.isSuccess, router, reset])

  if (user.userType === 'Organiser') {
    return (
      <div className='flex items-center justify-center min-h-screen'>
        <Loader2 />
      </div>
    )
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setValue('organiserLogo', file)
      setPreview(URL.createObjectURL(file))
      trigger('organiserLogo')
    }
  }

  const onSubmit = async (data) => {
    try {
      const socialLinks = [
        'twitter',
        'instagram',
        'facebook',
        'linkedin',
        'youtube',
        'website',
      ]
      socialLinks.forEach((link) => {
        if (!data.socialLinks[link]) {
          clearErrors(`socialLinks.${link}`)
        }
      })

      // Submit the form
      const response = await applyOrganiserMutation.mutateAsync(data)

      toast.success(response.message)
    } catch (error) {
      toast.error(error.message || 'Failed to submit organiser application')
    }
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
      <div className='bg-white shadow-lg rounded-lg p-8 '>
        <form
          className='space-y-6 md:grid md:grid-cols-2 gap-8'
          onSubmit={handleSubmit(onSubmit)}
        >
          {/* Left Section */}
          <div className='space-y-4'>
            <div>
              <input
                type='text'
                placeholder='Organizer Name'
                {...register('fullName')}
                onBlur={() => trigger('fullName')}
                className='w-full p-3 border rounded-lg focus:outline-none'
              />
              {errors.name && (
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
                <p className='text-red-500 text-sm mt-1'>
                  {errors.email.message}
                </p>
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
                <p className='text-red-500 text-sm mt-1'>
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div>
              <input
                type='text'
                placeholder='Address'
                {...register('address')}
                onBlur={() => trigger('address')}
                className='w-full p-3 border rounded-lg focus:outline-none'
              />
              {errors.address && (
                <p className='text-red-500 text-sm mt-1'>
                  {errors.address.message}
                </p>
              )}
            </div>

            <div>
              <textarea
                placeholder='Bio'
                {...register('bio')}
                onBlur={() => trigger('bio')}
                className='w-full p-3 border rounded-lg focus:outline-none'
                rows='4'
              ></textarea>
              {errors.bio && (
                <p className='text-red-500 text-sm mt-1'>
                  {errors.bio.message}
                </p>
              )}
            </div>

            <div>
              <input
                type='file'
                placeholder='Organiser Logo'
                onChange={handleImageChange}
                accept='image/*'
                className='w-full p-3 border rounded-lg focus:outline-none'
              />
              {errors.organiserLogo && (
                <p className='text-red-500 text-sm mt-1'>
                  {errors.organiserLogo.message}
                </p>
              )}
              {preview && (
                <div className='mt-4'>
                  <p className='text-sm font-medium'>Logo Preview:</p>
                  <img
                    src={preview}
                    alt='Logo Preview'
                    className='mt-2 h-32 w-32 rounded-lg object-cover'
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right Section - Social Media Links */}
          <div className='space-y-4'>
            <h2
              className='text-2xl font-thin text-gray-700 mb-4'
              style={{ fontFamily: 'Koulen' }}
            >
              Social Media (Optional)
            </h2>
            {[
              { key: 'twitter', Icon: FaTwitter },
              { key: 'instagram', Icon: FaInstagram },
              { key: 'facebook', Icon: FaFacebook },
              { key: 'linkedin', Icon: FaLinkedin },
              { key: 'youtube', Icon: FaYoutube },
              { key: 'website', Icon: FaGlobe },
            ].map(({ key, Icon }) => (
              <div key={key} className='flex flex-col'>
                <div className='flex items-center'>
                  <Icon className='mr-2 text-blue-500' />
                  <input
                    type='text'
                    placeholder={`${
                      key.charAt(0).toUpperCase() + key.slice(1)
                    } URL`}
                    {...register(`socialLinks.${key}`)}
                    onBlur={() => {
                      const value = getValues(`socialLinks.${key}`)
                      if (!value) {
                        clearErrors(`socialLinks.${key}`)
                      } else {
                        trigger(`socialLinks.${key}`)
                      }
                    }}
                    className='w-full p-3 border rounded-lg focus:outline-none'
                  />
                </div>
                {errors.socialLinks?.[key] && (
                  <p className='text-red-500 text-sm'>
                    {errors.socialLinks[key].message}
                  </p>
                )}
              </div>
            ))}

            <ButtonBlack
              type='submit'
              className={`w-full font-bold py-2 px-4 rounded ${
                isValid
                  ? 'bg-blue-500 hover:bg-blue-600 text-white'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
              disabled={applyOrganiserMutation.isLoading}
            >
              {applyOrganiserMutation.isLoading ? 'Submitting...' : 'Apply'}
            </ButtonBlack>
          </div>
        </form>
      </div>
    </div>
  )
}

export default OrganiserApply
