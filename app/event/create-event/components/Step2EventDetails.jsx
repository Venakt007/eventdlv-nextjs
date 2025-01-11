import { useFormContext, Controller } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function Step2EventDetails() {
  const {
    control,
    formState: { errors },
  } = useFormContext()

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="eventDates.startDate">Event Start Date *</Label>
        <Controller
          name="eventDates.startDate"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <Input
              type="datetime-local"
              id="eventDates.startDate"
              {...field}
              value={field.value || ""}
            />
          )}
        />
        {errors.eventDates?.startDate && (
          <p className="text-red-500 text-sm mt-1">
            {errors.eventDates.startDate.message}
          </p>
        )}
      </div>
      <div>
        <Label htmlFor="eventDates.endDate">Event End Date *</Label>
        <Controller
          name="eventDates.endDate"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <Input
              type="datetime-local"
              id="eventDates.endDate"
              {...field}
              value={field.value || ""}
            />
          )}
        />
        {errors.eventDates?.endDate && (
          <p className="text-red-500 text-sm mt-1">
            {errors.eventDates.endDate.message}
          </p>
        )}
      </div>
      {errors.eventDates?.message && (
        <p className="text-red-500 text-sm mt-1">{errors.eventDates.message}</p>
      )}
      <div>
        <Label htmlFor="contactPhone">Contact Phone *</Label>
        <Controller
          name="contactPhone"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <Input id="contactPhone" {...field} value={field.value || ""} />
          )}
        />
        {errors.contactPhone && (
          <p className="text-red-500 text-sm mt-1">
            {errors.contactPhone.message}
          </p>
        )}
      </div>
      <div>
        <Label htmlFor="contactEmail">Contact Email *</Label>
        <Controller
          name="contactEmail"
          control={control}
          defaultValue=""
          render={({ field }) => (
            <Input
              type="email"
              id="contactEmail"
              {...field}
              value={field.value || ""}
            />
          )}
        />
        {errors.contactEmail && (
          <p className="text-red-500 text-sm mt-1">
            {errors.contactEmail.message}
          </p>
        )}
      </div>
    </div>
  )
}
