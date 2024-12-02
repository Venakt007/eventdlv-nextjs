import { useFormContext } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

export default function Step3Location() {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext()
  const isOffline = watch('isOffline')
  console.log(errors)

  return (
    <div className='space-y-4'>
      {isOffline ? (
        <>
          <div>
            <Label htmlFor='eventVenue.name'>Venue Name</Label>
            <Input id='eventVenue.name' {...register('eventVenue.name')} />
            {errors.eventVenue?.name && (
              <p className='text-red-500'>{errors.eventVenue.name.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor='eventVenue.streetLine1'>
              Street Address Line 1
            </Label>
            <Input
              id='eventVenue.streetLine1'
              {...register('eventVenue.streetLine1')}
            />
            {errors.eventVenue?.streetLine1 && (
              <p className='text-red-500'>
                {errors.eventVenue.streetLine1.message}
              </p>
            )}
          </div>
          <div>
            <Label htmlFor='eventVenue.streetLine2'>
              Street Address Line 2
            </Label>
            <Input
              id='eventVenue.streetLine2'
              {...register('eventVenue.streetLine2')}
            />
            {errors.eventVenue?.streetLine2 && (
              <p className='text-red-500'>
                {errors.eventVenue.streetLine2.message}
              </p>
            )}
          </div>
        </>
      ) : (
        <div>
          <Label htmlFor='eventUrl'>Online Event URL*</Label>
          <Input
            id='eventUrl'
            {...register('eventUrl')}
            placeholder='https://your-event-url.com'
            aria-invalid={errors.eventUrl ? 'true' : 'false'}
          />
          {errors.eventUrl && (
            <p className='text-red-500 text-sm mt-1'>
              {errors.eventUrl.message}
            </p>
          )}
        </div>
      )}
      <div>
        <Label htmlFor='city'>City</Label>
        <Input id='city' {...register('city')} />
        {errors.city && <p className='text-red-500'>{errors.city.message}</p>}
      </div>
    </div>
  )
}
