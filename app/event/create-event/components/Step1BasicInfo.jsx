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

const MAX_FILE_SIZE = 2 * 1024 * 1024 // 2MB
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const ACCEPTED_VIDEO_TYPES = ['video/mp4', 'video/webm', 'video/ogg']

export default function Step1BasicInfo({ categories }) {
  const {
    control,
    formState: { errors },
    setValue,
    trigger,
    watch,
    clearErrors,
  } = useFormContext()

  const {
    fields: bannerImage,
    append: appendMedia,
    remove: removeMedia,
  } = useFieldArray({
    control,
    name: 'bannerImage',
  })

  // Watch field values
  const watchedTitle = watch('title')
  const watchedDescription = watch('description')

  const validateFile = (file) => {
    if (!file) return 'Banner image is required.'

    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      return 'File size exceeds the maximum limit of 2MB.'
    }

    // Check file type
    const isImage = ACCEPTED_IMAGE_TYPES.includes(file.type)
    const isVideo = ACCEPTED_VIDEO_TYPES.includes(file.type)

    if (!isImage && !isVideo) {
      return 'Invalid file type. Only JPEG, PNG, WebP, MP4, WebM, or OGG formats are supported.'
    }

    return true
  }

  const handleFileChange = (onChange) => (e) => {
    const file = e.target.files?.[0]
    const validationResult = validateFile(file)

    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const base64String = reader.result
        localStorage.setItem('bannerImage', base64String)
        console.log('Image saved in local storage!')
      }
      reader.readAsDataURL(file)
    }

    if (validationResult === true) {
      // Clear previous media
      removeMedia(0)

      // Create file object for form
      const fileObject = {
        file,
        type: ACCEPTED_IMAGE_TYPES.includes(file.type) ? 'image' : 'video',
        url: URL.createObjectURL(file),
      }

      onChange(fileObject)
      setValue('bannerImage', [fileObject])
      trigger('bannerImage')
    } else {
      // Show error toast
      toast.error(validationResult)

      // Clear the file input
      e.target.value = ''

      // Reset the field
      onChange(null)
      setValue('bannerImage', [])
    }
  }

  return (
    <div className='space-y-4'>
      <div className='border rounded-lg p-6 text-center bg-white'>
        <Controller
          name='bannerImage'
          control={control}
          render={({ field: { value, onChange } }) => (
            <div
              className={`
                flex flex-col items-center justify-center 
                border-dashed border-2 rounded-lg h-80 w-full
                ${errors.bannerImage ? 'border-red-500' : 'border-gray-300'}
              `}
            >
              {!value || value.length === 0 ? (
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
                      onChange={handleFileChange(onChange)}
                      accept='image/jpeg,image/png,image/webp,video/mp4,video/webm,video/ogg'
                      style={{ display: 'none' }}
                    />
                  </label>
                </>
              ) : (
                <div className='relative h-full w-full'>
                  {value[0].type === 'video' ? (
                    <video
                      src={value[0].url}
                      controls
                      className='h-full w-full object-cover rounded-lg'
                    />
                  ) : (
                    <img
                      src={value[0].url}
                      alt='Uploaded Preview'
                      className='h-full w-full object-cover rounded-lg'
                    />
                  )}
                  <button
                    type='button'
                    onClick={() => {
                      onChange(null)
                      setValue('bannerImage', [])
                    }}
                    className='absolute top-2 right-2 bg-gray-700 text-white p-2 rounded-full shadow-lg hover:bg-red-500 border-white border-2'
                  >
                    <FaTrashAlt />
                  </button>
                </div>
              )}
            </div>
          )}
          rules={{
            validate: {
              required: (value) =>
                (value && value.length > 0) || 'Banner image is required.',
              fileType: (value) => {
                if (!value || value.length === 0)
                  return 'Banner image is required.'
                const file = value[0].file
                return (
                  validateFile(file) === true || 'Invalid file type or size.'
                )
              },
            },
          }}
        />

        {/* Display errors */}
        {errors.bannerImage && (
          <p className='text-red-500 text-sm mt-1'>
            {errors.bannerImage.message}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor='title'>Event Title *</Label>
        <Controller
          name='title'
          control={control}
          render={({ field }) => (
            <div className='relative'>
              <Input
                id='title'
                {...field}
                onChange={(e) => {
                  field.onChange(e)
                  // Clear errors if input becomes valid
                  if (e.target.value.length >= 5) {
                    clearErrors('title')
                  }
                }}
                className={errors.title ? 'border-red-500' : ''}
              />
              {/* Character count */}
              <span className='absolute right-2 bottom-2 text-xs text-gray-500'>
                {field.value?.length || 0}/100
              </span>
            </div>
          )}
        />
        {errors.title && (
          <p className='text-red-500 text-sm mt-1'>{errors.title.message}</p>
        )}
      </div>
      <div>
        <Label htmlFor='category'>Category *</Label>
        <Controller
          name='category'
          control={control}
          render={({ field }) => (
            <Select
              onValueChange={(value) => {
                field.onChange(value)
                // Clear errors when a valid selection is made
                clearErrors('category')
              }}
              value={field.value}
            >
              <SelectTrigger
                className={`bg-white ${
                  errors.category ? 'border-red-500' : ''
                }`}
              >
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
        {errors.category && (
          <p className='text-red-500 text-sm mt-1'>{errors.category.message}</p>
        )}
      </div>
      <div>
        <Label htmlFor='description'>Description *</Label>
        <Controller
          name='description'
          control={control}
          render={({ field }) => (
            <div className='relative'>
              <Textarea
                id='description'
                {...field}
                onChange={(e) => {
                  field.onChange(e)
                  // Clear errors if input becomes valid
                  if (e.target.value.length >= 20) {
                    clearErrors('description')
                  }
                }}
                className={errors.description ? 'border-red-500' : ''}
              />
              {/* Character count */}
              <span className='absolute right-2 bottom-2 text-xs text-gray-500'>
                {field.value?.length || 0}/1000
              </span>
            </div>
          )}
        />
        {errors.description && (
          <p className='text-red-500 text-sm mt-1'>
            {errors.description.message}
          </p>
        )}
      </div>

      <EventHashtags />
    </div>
  )
}

const EventHashtags = () => {
  const {
    control,
    watch,
    formState: { errors },
  } = useFormContext()

  const {
    fields: eventHashtags,
    append: appendTag,
    remove: removeTag,
  } = useFieldArray({
    control,
    name: 'hashtags',
  })

  // Watch hashtags for dynamic rendering
  const watchedHashtags = watch('hashtags')

  const handleHashtagInput = (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      const value = e.target.value.trim()

      // Basic validation before adding
      if (value) {
        // Remove # if user adds it
        const cleanedTag = value.replace(/^#/, '')

        // Check for duplicates
        if (!watchedHashtags?.includes(cleanedTag)) {
          // Limit hashtags to a reasonable number (e.g., 5)
          if (watchedHashtags?.length >= 5) {
            toast.error('Maximum of 5 hashtags allowed')
            return
          }

          appendTag(cleanedTag)
          e.target.value = '' // Clear input
        } else {
          toast.error('This hashtag already exists')
        }
      }
    }
  }

  const selectPredefinedHashtag = (tag) => {
    // Remove # if present
    const cleanedTag = tag.replace(/^#/, '')

    if (!watchedHashtags?.includes(cleanedTag)) {
      // Check hashtag limit
      if (watchedHashtags?.length >= 5) {
        toast.error('Maximum of 5 hashtags allowed')
        return
      }

      appendTag(cleanedTag)
    } else {
      toast.error('This hashtag already exists')
    }
  }

  return (
    <div>
      <label className='block mb-2'>Hashtags *</label>

      {/* Display Current Hashtags */}
      <div className='flex flex-wrap'>
        {watchedHashtags?.map((tag, idx) => (
          <div
            key={idx}
            className='bg-green-200 px-2 py-1 rounded-full mr-2 mb-2 flex items-center'
          >
            #{tag}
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
      <div className='relative'>
        <input
          type='text'
          placeholder='Add new hashtag'
          className={`
            border p-2 w-full mb-3
            ${errors.hashtags ? 'border-red-500' : 'border-gray-300'}
          `}
          onKeyDown={handleHashtagInput}
        />
        {errors.hashtags && (
          <p className='text-red-500 text-sm mb-1'>{errors.hashtags.message}</p>
        )}
      </div>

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

      {/* Optional: Show total hashtags */}
      {watchedHashtags && (
        <p className='text-xs text-gray-500'>
          {watchedHashtags.length}/5 hashtags
        </p>
      )}
    </div>
  )
}
