import { useFormContext, useFieldArray } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'

export default function Step5AdditionalInfo() {
  const { register, control } = useFormContext()
  const {
    fields: itemsFields,
    append: appendItem,
    remove: removeItem,
  } = useFieldArray({
    control,
    name: 'itemsToCarry',
  })
  const {
    fields: arrangementsFields,
    append: appendArrangement,
    remove: removeArrangement,
  } = useFieldArray({
    control,
    name: 'arrangementDetails',
  })
  const {
    fields: utilitiesFields,
    append: appendUtility,
    remove: removeUtility,
  } = useFieldArray({
    control,
    name: 'utilities',
  })

  return (
    <div className='space-y-6'>
      <div>
        <h3 className='text-lg font-semibold mb-2'>Items to Carry</h3>
        {itemsFields.map((field, index) => (
          <div key={field.id} className='flex items-center space-x-2 mb-2'>
            <Input {...register(`itemsToCarry.${index}`)} />
            <Button
              type='button'
              onClick={() => removeItem(index)}
              variant='destructive'
            >
              Remove
            </Button>
          </div>
        ))}
        <Button type='button' onClick={() => appendItem('')}>
          Add Item
        </Button>
      </div>

      <div>
        <h3 className='text-lg font-semibold mb-2'>Arrangement Details</h3>
        {arrangementsFields.map((field, index) => (
          <div key={field.id} className='flex items-center space-x-2 mb-2'>
            <Textarea {...register(`arrangementDetails.${index}`)} />
            <Button
              type='button'
              onClick={() => removeArrangement(index)}
              variant='destructive'
            >
              Remove
            </Button>
          </div>
        ))}
        <Button type='button' onClick={() => appendArrangement('')}>
          Add Arrangement Detail
        </Button>
      </div>

      <div>
        <h3 className='text-lg font-semibold mb-2'>Utilities</h3>
        {utilitiesFields.map((field, index) => (
          <div key={field.id} className='flex items-center space-x-2 mb-2'>
            <Input {...register(`utilities.${index}`)} />
            <Button
              type='button'
              onClick={() => removeUtility(index)}
              variant='destructive'
            >
              Remove
            </Button>
          </div>
        ))}
        <Button type='button' onClick={() => appendUtility('')}>
          Add Utility
        </Button>
      </div>
    </div>
  )
}
