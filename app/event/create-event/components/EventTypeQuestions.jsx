'use client'

import { useState } from 'react'
import { useFormContext } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export default function EventTypeQuestions({ onComplete }) {
  const [isOffline, setIsOffline] = useState(null)
  const [isPaid, setIsPaid] = useState(null)
  const { setValue } = useFormContext()

  const handleIsOfflineChoice = (choice) => {
    setIsOffline(choice)
    setValue('isOffline', choice)
  }

  const handleIsPaidChoice = (choice) => {
    setIsPaid(choice)
    setValue('isPaid', choice)
    if (isOffline !== null) {
      onComplete()
    }
  }

  return (
    <div className='flex items-center justify-center px-4 sm:px-40 lg:px-28 my-40 sm:my-20 lg:my-32'>
      <Card className='w-[350px]'>
        <CardHeader>
          <CardTitle>Event Type</CardTitle>
          <CardDescription>
            {isOffline === null
              ? 'Is your event online or offline?'
              : 'Is your event paid or free?'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isOffline === null ? (
            <div className='flex justify-between'>
              <Button
                onClick={() => handleIsOfflineChoice(false)}
                variant={isOffline === false ? 'default' : 'outline'}
              >
                Online
              </Button>
              <Button
                onClick={() => handleIsOfflineChoice(true)}
                variant={isOffline === true ? 'default' : 'outline'}
              >
                Offline
              </Button>
            </div>
          ) : (
            <div className='flex justify-between'>
              <Button
                onClick={() => handleIsPaidChoice(true)}
                variant={isPaid === true ? 'default' : 'outline'}
              >
                Paid
              </Button>
              <Button
                onClick={() => handleIsPaidChoice(false)}
                variant={isPaid === false ? 'default' : 'outline'}
              >
                Free
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
