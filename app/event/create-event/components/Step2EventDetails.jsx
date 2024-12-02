import { useFormContext, Controller } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'

export default function Step2EventDetails() {
  const {
    control,
    watch,
    formState: { errors },
  } = useFormContext()
  const isOffline = watch('isOffline')

  return (
    <div className='space-y-4'>
      <div>
        <Label htmlFor='eventStartDate'>Event Start Date</Label>
        <Controller
          name='eventStartDate'
          control={control}
          render={({ field }) => (
            <Input type='datetime-local' id='eventStartDate' {...field} />
          )}
        />
        {errors.eventStartDate && (
          <p className='text-red-500 text-sm mt-1'>
            {errors.eventStartDate.message}
          </p>
        )}
      </div>
      <div>
        <Label htmlFor='eventEndDate'>Event End Date</Label>
        <Controller
          name='eventEndDate'
          control={control}
          render={({ field }) => (
            <Input type='datetime-local' id='eventEndDate' {...field} />
          )}
        />
        {errors.eventEndDate && (
          <p className='text-red-500 text-sm mt-1'>
            {errors.eventEndDate.message}
          </p>
        )}
      </div>
      <div>
        <Label htmlFor='contactPhone'>Contact Phone</Label>
        <Controller
          name='contactPhone'
          control={control}
          render={({ field }) => <Input id='contactPhone' {...field} />}
        />
        {errors.contactPhone && (
          <p className='text-red-500 text-sm mt-1'>
            {errors.contactPhone.message}
          </p>
        )}
      </div>
      <div>
        <Label htmlFor='contactEmail'>Contact Email</Label>
        <Controller
          name='contactEmail'
          control={control}
          render={({ field }) => (
            <Input type='email' id='contactEmail' {...field} />
          )}
        />
        {errors.contactEmail && (
          <p className='text-red-500 text-sm mt-1'>
            {errors.contactEmail.message}
          </p>
        )}
      </div>
    </div>
  )
}
