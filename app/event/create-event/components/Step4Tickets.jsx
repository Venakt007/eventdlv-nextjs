import { useFormContext, useFieldArray, Controller } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export default function Step4Tickets() {
  const {
    control,
    watch,
    formState: { errors },
  } = useFormContext()
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'ticketInfo',
  })
  const isPaid = watch('isPaid')
  const isOnline = watch('isOnline')

  return (
    <div className='space-y-4'>
      <div>
        <Label htmlFor='totalTickets'>Total Tickets</Label>
        <Controller
          name='totalTickets'
          control={control}
          render={({ field }) => (
            <Input
              type='number'
              id='totalTickets'
              {...field}
              onChange={(e) => field.onChange(parseInt(e.target.value))}
            />
          )}
        />
        {errors.totalTickets && (
          <p className='text-red-500 text-sm mt-1'>
            {errors.totalTickets.message}
          </p>
        )}
      </div>
      <div>
        <Label htmlFor='minTicketsPerBooking'>
          Minimum Tickets Per Booking
        </Label>
        <Controller
          name='minTicketsPerBooking'
          control={control}
          defaultValue={1}
          render={({ field }) => (
            <Input
              type='number'
              id='minTicketsPerBooking'
              {...field}
              onChange={(e) => field.onChange(parseInt(e.target.value))}
            />
          )}
        />
        {errors.minTicketsPerBooking && (
          <p className='text-red-500 text-sm mt-1'>
            {errors.minTicketsPerBooking.message}
          </p>
        )}
      </div>
      <div>
        <Label htmlFor='maxTicketsPerBooking'>
          Maximum Tickets Per Booking
        </Label>
        <Controller
          name='maxTicketsPerBooking'
          control={control}
          render={({ field }) => (
            <Input
              type='number'
              id='maxTicketsPerBooking'
              {...field}
              onChange={(e) => field.onChange(parseInt(e.target.value))}
            />
          )}
        />
        {errors.maxTicketsPerBooking && (
          <p className='text-red-500 text-sm mt-1'>
            {errors.maxTicketsPerBooking.message}
          </p>
        )}
      </div>
      {isPaid && !isOnline && (
        <>
          <div>
            <Label htmlFor='saleStartDatetime'>Sale Start Date</Label>
            <Controller
              name='saleStartDatetime'
              control={control}
              render={({ field }) => (
                <Input
                  type='datetime-local'
                  id='saleStartDatetime'
                  {...field}
                />
              )}
            />
            {errors.saleStartDatetime && (
              <p className='text-red-500 text-sm mt-1'>
                {errors.saleStartDatetime.message}
              </p>
            )}
          </div>
          <div>
            <Label htmlFor='saleEndDatetime'>Sale End Date</Label>
            <Controller
              name='saleEndDatetime'
              control={control}
              render={({ field }) => (
                <Input type='datetime-local' id='saleEndDatetime' {...field} />
              )}
            />
            {errors.saleEndDatetime && (
              <p className='text-red-500 text-sm mt-1'>
                {errors.saleEndDatetime.message}
              </p>
            )}
          </div>
          <div>
            <h3 className='text-lg font-semibold mb-2'>Ticket Types</h3>
            {fields.map((field, index) => (
              <div key={field.id} className='space-y-2 mb-4 p-4 border rounded'>
                <Label htmlFor='maxTicketsPerBooking'>Ticket Type</Label>

                <Controller
                  className='bg-white'
                  name={`ticketInfo.${index}.ticketType`}
                  control={control}
                  render={({ field }) => (
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                      className='bg-white'
                    >
                      <SelectTrigger className='bg-white'>
                        <SelectValue placeholder='Select ticket type' />
                      </SelectTrigger>
                      <SelectContent className='font-sans'>
                        <SelectItem value='Gold'>Gold</SelectItem>
                        <SelectItem value='Silver'>Silver</SelectItem>
                        <SelectItem value='Platinum'>Platinum</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.ticketInfo?.[index]?.ticketType && (
                  <p className='text-red-500 text-sm'>
                    {errors.ticketInfo[index].ticketType.message}
                  </p>
                )}
                <Label htmlFor='maxTicketsPerBooking'>Total Quantity</Label>
                <Controller
                  name={`ticketInfo.${index}.totalQuantity`}
                  control={control}
                  render={({ field }) => (
                    <Input
                      type='number'
                      placeholder='Total Quantity'
                      {...field}
                      onChange={(e) => field.onChange(parseInt(e.target.value))}
                    />
                  )}
                />
                {errors.ticketInfo?.[index]?.totalQuantity && (
                  <p className='text-red-500 text-sm'>
                    {errors.ticketInfo[index].totalQuantity.message}
                  </p>
                )}
                <Label htmlFor='maxTicketsPerBooking'>Total Price</Label>
                <Controller
                  name={`ticketInfo.${index}.price`}
                  control={control}
                  render={({ field }) => (
                    <Input
                      type='number'
                      placeholder='Price'
                      {...field}
                      onChange={(e) =>
                        field.onChange(parseFloat(e.target.value))
                      }
                    />
                  )}
                />
                {errors.ticketInfo?.[index]?.price && (
                  <p className='text-red-500 text-sm'>
                    {errors.ticketInfo[index].price.message}
                  </p>
                )}

                <Button
                  type='button'
                  onClick={() => remove(index)}
                  variant='destructive'
                >
                  Remove Ticket Type
                </Button>
              </div>
            ))}
            <Button
              type='button'
              onClick={() =>
                append({ ticketType: '', totalQuantity: 0, price: 0 })
              }
            >
              Add Ticket Type
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
