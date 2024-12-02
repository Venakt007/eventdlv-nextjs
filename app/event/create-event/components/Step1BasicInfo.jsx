import { useFormContext, Controller } from 'react-hook-form'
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

export default function Step1BasicInfo({ categories }) {
  const {
    control,
    formState: { errors, touchedFields },
  } = useFormContext()

  return (
    <div className='space-y-4  '>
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
    </div>
  )
}
