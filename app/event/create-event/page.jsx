'use client'

import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useForm, FormProvider } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { eventSchema } from '@/utils/formSchema'
import {
  saveEventToLocalStorage,
  getEventFromLocalStorage,
  clearEventFromLocalStorage,
  saveCurrentStepToLocalStorage,
  getCurrentStepFromLocalStorage,
} from '@/store/LocalStorage'
import Step1BasicInfo from './components/Step1BasicInfo'
import Step2EventDetails from './components/Step2EventDetails'
import Step3Location from './components/Step3Location'
import Step4Tickets from './components/Step4Tickets'
import Step5AdditionalInfo from './components/Step5AdditionalInfo'
import { clearEventData, setEventData } from '@/store/slices/eventSlice'
import StepNavigation from './components/StepNavigation'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import EventTypeQuestions from './components/EventTypeQuestions'
import DiscardEventDialog from './components/DiscardEventDialog'
import { useRouter } from 'next/navigation'
import { useCreateEvent } from '@/api/react-query/queries'
import Step6Preview from './components/Step6Preview'

const categories = ['Conference', 'Seminar', 'Workshop', 'Other']

export default function CreateEventPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formError, setFormError] = useState(null)
  const dispatch = useDispatch()
  const eventData = useSelector((state) => state.event)
  const router = useRouter()
  const createEvent = useCreateEvent()

  const methods = useForm({
    resolver: zodResolver(eventSchema),
    defaultValues: eventData,
    mode: 'onChange',
    reValidateMode: 'onBlur',
  })
  const isPaid = methods.getValues('isPaid')
  const isOffline = methods.getValues('isOffline')

  // Load event data from localStorage if available
  useEffect(() => {
    const savedEvent = getEventFromLocalStorage()
    const savedStep = getCurrentStepFromLocalStorage()
    const savedBannerImage = localStorage.getItem('eventBannerImage')

    if (savedEvent) {
      dispatch(setEventData(savedEvent))
      methods.reset(savedEvent)
    }
    if (savedStep) {
      setCurrentStep(savedStep)
    }

    if (savedBannerImage) {
      methods.setValue('bannerImage', savedBannerImage)
    }
  }, [dispatch, methods])

  // Submit the form data
  const onSubmit = async (data) => {
    try {
      const savedEvent = getEventFromLocalStorage()
      const response = await createEvent.mutateAsync(savedEvent)

      // clearEventFromLocalStorage()
      // dispatch(clearEventData())

      toast.success(response.message)
      // router.push(`/event/event-success?eventId=${response.data._id}`)
    } catch (error) {
      console.log(error)
      toast.error('Failed to create event')
    }
  }

  //  Function to handle discarding the event
  const handleDiscard = () => {
    clearEventFromLocalStorage()
    localStorage.removeItem('eventBannerImage')
    dispatch(clearEventData())
    methods.reset({})
    setCurrentStep(0)
    toast.info('Event discarded!')
    router.push('/')
  }

  // Function to get fields to validate based on the current step
  const getFieldsToValidate = (step) => {
    switch (step) {
      case 1:
        return ['title', 'category', 'description', 'hashtags']
      case 2:
        return [
          'eventStartDate',
          'eventEndDate',
          'contactPhone',
          'contactEmail',
        ]
      case 3:
        return isOffline
          ? ['city', 'eventVenue', 'mapLocation']
          : ['eventUrl', 'city']
      case 4:
        return isPaid
          ? [
              'totalTickets',
              'minTicketsPerBooking',
              'maxTicketsPerBooking',
              'saleStartDatetime',
              'saleEndDatetime',
              'ticketInfo',
            ]
          : ['totalTickets', 'minTicketsPerBooking', 'maxTicketsPerBooking']
      case 5:
        return isOffline
          ? ['itemsToCarry', 'arrangementDetails', 'utilities']
          : []
      default:
        return []
    }
  }

  //  Function to check if all fields in the current step are valid
  const handleSaveAndNext = async () => {
    setFormError(null)
    const fieldsToValidate = getFieldsToValidate(currentStep)
    const result = await methods.trigger(fieldsToValidate, {
      shouldFocus: true,
    })
    const currentData = methods.getValues()

    if (currentStep === 1) {
      // Save bannerImage directly into currentData
      const bannerImage = localStorage.getItem('bannerImage')
      if (bannerImage) {
        currentData.bannerImage = bannerImage
      }
    }

    saveEventToLocalStorage(currentData) // Save the entire current data to localStorage
    dispatch(setEventData(currentData)) // Update the Redux store

    if (result) {
      if (currentStep < 6) {
        const nextStep = currentStep + 1
        setCurrentStep(nextStep)
        saveCurrentStepToLocalStorage(nextStep)
        const nextStepFields = getFieldsToValidate(nextStep)
        methods.clearErrors(nextStepFields)
      }
    } else {
      setFormError('Please fix the errors before proceeding.')
      toast.error('There are validation errors. Please check the form.')
    }
  }

  //  Helper function to save event data to localStorage
  const handleStepChange = (step) => {
    const fieldsToClear = getFieldsToValidate(step - 1)
    methods.clearErrors(fieldsToClear)

    const currentData = methods.getValues()
    saveEventToLocalStorage(currentData)
    dispatch(setEventData(currentData))

    setCurrentStep(step)
    saveCurrentStepToLocalStorage(step)
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <EventTypeQuestions onComplete={() => setCurrentStep(1)} />
      case 1:
        return <Step1BasicInfo categories={categories} /> // Updated Step1BasicInfo
      case 2:
        return <Step2EventDetails />
      case 3:
        return <Step3Location />
      case 4:
        return <Step4Tickets />
      case 5:
        return isOffline ? <Step5AdditionalInfo /> : <Step6Preview />
      case 6:
        return <Step6Preview />
      default:
        return null
    }
  }

  return (
    <>
      <div className='bg-[#d0f5f0]  inset-0 bg-[radial-gradient(#838485_0.5px,transparent_1px)] [background-size:16px_16px] h-[100px] flex items-center'>
        <h1
          className='text-4xl bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-violet-500 font-thin px-4 sm:px-10 md:px-20 py-6 relative inline-block'
          style={{
            textDecoration: 'underline',
            textDecorationColor: '#EBBD5B', // Underline color
            textDecorationThickness: '3px', // Adjust thickness
            textUnderlineOffset: '4px', // Offset to ensure it has space
          }}
        >
          Create Event
        </h1>
        <DiscardEventDialog onDiscard={handleDiscard} />
      </div>
      {currentStep > 0 && (
        <StepNavigation
          currentStep={currentStep}
          setCurrentStep={handleStepChange}
          isOffline={isOffline}
        />
      )}

      <div className='common-container font-sans form-container'>
        <div className='border px-6 sm:px-8 md:px-12 lg:px-16 py-12 sm:py-6 md:py-8 lg:py-10 rounded-xl sm:rounded-2xl md:rounded-3xl lg:rounded-4xl bg-[#D0DFDE]  '>
          {' '}
          <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(onSubmit)}>
              {renderStep()}
              {currentStep > 0 && (
                <div className='mt-4 flex justify-between'>
                  {currentStep > 1 && (
                    <Button
                      type='button'
                      onClick={() => handleStepChange(currentStep - 1)}
                    >
                      Previous
                    </Button>
                  )}
                  {currentStep < (isOffline ? 6 : 5) ? (
                    <Button type='button' onClick={handleSaveAndNext}>
                      Save and Next
                    </Button>
                  ) : (
                    <Button type='submit' onClick={onSubmit}>
                      Create Event
                    </Button>
                  )}
                </div>
              )}
            </form>
          </FormProvider>
        </div>
      </div>
    </>
  )
}
