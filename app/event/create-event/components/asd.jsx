import { useFormContext, Controller, useFieldArray } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { predefinedHashtags } from '@/utils/hashtags'
import { FaCamera, FaVideo, FaTrashAlt } from 'react-icons/fa'
import { GoUpload } from 'react-icons/go'
import { toast } from 'sonner'

const MAX_FILE_SIZE = 2 * 1024 * 1024
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const ACCEPTED_VIDEO_TYPES = ['video/mp4', 'video/webm', 'video/ogg']

export default function Step1BasicInfo({ categories }) {
  const {
    control,
    register,
    formState: { errors, touchedFields },
    setValue,
    getValues,
  } = useFormContext()

  const {
    fields: bannerImage,
    append: appendMedia,
    remove: removeMedia,
  } = useFieldArray({
    control,
    name: 'bannerImage',
  })

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const isImage = ACCEPTED_IMAGE_TYPES.includes(file.type)
    const isVideo = ACCEPTED_VIDEO_TYPES.includes(file.type)

    if (file.size > MAX_FILE_SIZE) {
      toast.error('File size exceeds the maximum limit of 2MB.')
      return
    }

    if (!isImage && !isVideo) {
      toast.error(
        'Invalid file type. Please select an image (JPEG, PNG, WebP) or video (MP4, WebM, OGG).'
      )
      return
    }

    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const base64String = reader.result
        localStorage.setItem('bannerImage', base64String)
        console.log('Image saved in local storage!')
      }
      reader.readAsDataURL(file)
    }

    const fileURL = URL.createObjectURL(file)
    const newMedia = {
      url: fileURL,
    }

    appendMedia(newMedia)
    setValue('bannerImage', [newMedia])
  }

  const handleRemoveMedia = (id) => {
    removeMedia(0)
    localStorage.removeItem('bannerImage')
    setValue('bannerImage', [])
  }

  return (
    <div className='space-y-4'>
      <div className='border rounded-lg p-6 text-center bg-white'>
        <div className='flex flex-col items-center justify-center border-dashed border-2 border-gray-300 rounded-lg h-80 w-full'>
          {bannerImage.length === 0 ? (
            <>
              <div className='flex items-center justify-center space-x-4'>
                <FaCamera size={45} className='text-gray-500' />
                <FaVideo size={50} className='text-gray-500' />
              </div>
              <p className='mt-4 text-gray-800'>Drag and drop a file</p>
              <p className='text-gray-400 text-sm sm:text-sm lg:text-lg'>
                Drag and drop or select an image or video file.
              </p>
              <label
                htmlFor='file-upload'
                className='mt-4 p-5 cursor-pointer text-gray-700 rounded-lg border-gray-700 border-2 flex items-center justify-center space-x-2'
              >
                <span className='flex items-center'>
                  <GoUpload size={30} className='text-gray-500 mr-2' />
                  Upload Media
                </span>
                <input
                  id='file-upload'
                  type='file'
                  onChange={handleFileChange}
                  accept='image/jpeg,image/png,image/webp,video/mp4,video/webm,video/ogg'
                  style={{ display: 'none' }}
                />
              </label>
            </>
          ) : (
            <div className='relative h-full w-full'>
              {bannerImage[0].type === 'video' ? (
                <video
                  src={bannerImage[0].url}
                  controls
                  className='h-full w-full object-cover rounded-lg'
                />
              ) : (
                <img
                  src={bannerImage[0].url}
                  alt='Uploaded Preview'
                  className='h-full w-full object-cover rounded-lg'
                />
              )}
              <button
                onClick={() => handleRemoveMedia(bannerImage[0].id)}
                className='absolute top-2 right-2 bg-gray-700 text-white p-2 rounded-full shadow-lg hover:bg-red-500 border-white border-2'
              >
                <FaTrashAlt />
              </button>
            </div>
          )}
        </div>{' '}
        {touchedFields.bannerImage && errors.bannerImage && (
          <p className='text-red-500 text-sm mt-1'>
            {errors.bannerImage.message}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor='title'>Event Title</Label>
        <Controller
          name='title'
          control={control}
          render={({ field }) => <Input id='title' {...field} />}
        />
        {touchedFields.title && errors.title && (
          <p className='text-red-500 text-sm mt-1'>{errors.title.message}</p>
        )}
      </div>
      <div>
        <Label htmlFor='category'>Category</Label>
        <Controller
          name='category'
          control={control}
          render={({ field }) => (
            <Select
              onValueChange={field.onChange}
              className='bg-white'
              defaultValue={field.value}
            >
              <SelectTrigger className='bg-white'>
                <SelectValue placeholder='Select a category' />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem
                    key={category}
                    value={category}
                    className='font-sans'
                  >
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {touchedFields.category && errors.category && (
          <p className='text-red-500 text-sm mt-1'>{errors.category.message}</p>
        )}
      </div>
      <div>
        <Label htmlFor='description'>Description</Label>
        <Controller
          name='description'
          control={control}
          render={({ field }) => <Textarea id='description' {...field} />}
        />
        {touchedFields.description && errors.description && (
          <p className='text-red-500 text-sm mt-1'>
            {errors.description.message}
          </p>
        )}
      </div>

      <EventForm />
    </div>
  )
}

const EventForm = () => {
  const { control } = useFormContext()
  const {
    fields: eventHashtags,
    append: appendTag,
    remove: removeTag,
  } = useFieldArray({
    control,
    name: 'eventHashtags',
  })

  // Handle input for adding new hashtags
  const handleHashtagInput = (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      const value = e.target.value.trim()
      if (value && !eventHashtags.some((tag) => tag.value === value)) {
        appendTag({ value }) // Append as an object
        e.target.value = '' // Clear input
      }
    }
  }

  // Select predefined hashtags
  const selectPredefinedHashtag = (tag) => {
    if (!eventHashtags.some((field) => field.value === tag)) {
      appendTag({ value: tag }) // Append as an object
    }
  }

  return (
    <div>
      <label className='block mb-2'>Hashtags:</label>

      {/* Display Current Hashtags */}
      <div className='flex flex-wrap'>
        {eventHashtags.map((field, idx) => (
          <div
            key={field.id || idx} // Add fallback key in case `id` isn't available
            className='bg-green-200 px-2 py-1 rounded-full mr-2 mb-2 flex items-center'
          >
            #{field.value}
            <button
              type='button'
              onClick={() => removeTag(idx)}
              className='ml-2 text-red-600'
            >
              &times;
            </button>
          </div>
        ))}
      </div>

      {/* Input for Adding New Hashtag */}
      <input
        type='text'
        placeholder='Add new hashtag'
        className='border p-2 w-full mb-3'
        onKeyDown={handleHashtagInput}
      />

      {/* Predefined Hashtags */}
      <div className='flex flex-wrap mb-3'>
        {predefinedHashtags.map((tag, idx) => (
          <div
            key={idx}
            className='bg-gray-200 px-2 py-1 rounded-full mr-2 mb-2 cursor-pointer'
            onClick={() => selectPredefinedHashtag(tag)}
          >
            #{tag}
          </div>
        ))}
      </div>
    </div>
  )
}
