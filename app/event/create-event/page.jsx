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

const categories = ['Conference', 'Seminar', 'Workshop', 'Other']

export default function CreateEventPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formError, setFormError] = useState(null)
  const dispatch = useDispatch()
  const eventData = useSelector((state) => state.event)
  const router = useRouter()

  const methods = useForm({
    resolver: zodResolver(eventSchema),
    defaultValues: eventData,
    mode: 'onTouched',
    reValidateMode: 'onBlur',
  })

  useEffect(() => {
    const savedEvent = getEventFromLocalStorage()
    const savedStep = getCurrentStepFromLocalStorage()
    if (savedEvent) {
      dispatch(setEventData(savedEvent))
      methods.reset(savedEvent)
    }
    if (savedStep) {
      setCurrentStep(savedStep)
    }
  }, [dispatch, methods, currentStep])

  const onSubmit = async (data) => {
    console.log('Form submitted:', data)
    // Here you would typically send the data to your API
    // For example:
    // await createEvent(data)
    clearEventFromLocalStorage()
    dispatch(clearEventData())
    toast.success('Event created successfully!')
    // Redirect to success page or show success message
  }

  const handleDiscard = () => {
    clearEventFromLocalStorage()
    dispatch(clearEventData())
    methods.reset({})
    setCurrentStep(0)
    toast.success('Event discarded successfully!')
    router.push('/') // Redirect to home page or wherever you want
  }

  const getFieldsToValidate = (step) => {
    const isPaid = methods.getValues('isPaid')
    switch (step) {
      case 1:
        return ['title', 'category', 'description']
      case 2:
        return [
          'eventStartDate',
          'eventEndDate',
          'contactPhone',
          'contactEmail',
        ]
      case 3:
        return ['city', 'eventVenue', 'mapLocation']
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
        return ['itemsToCarry', 'arrangementDetails', 'utilities']
      default:
        return []
    }
  }

  const handleSaveAndNext = async () => {
    setFormError(null)
    const fieldsToValidate = getFieldsToValidate(currentStep)

    // Only validate current step fields
    const result = await methods.trigger(fieldsToValidate, {
      shouldFocus: true,
    })

    const currentData = methods.getValues()
    saveEventToLocalStorage(currentData)
    dispatch(setEventData(currentData))

    if (result) {
      if (currentStep < 5) {
        const nextStep = currentStep + 1
        setCurrentStep(nextStep)
        saveCurrentStepToLocalStorage(nextStep)
        // Clear errors for next step fields
        const nextStepFields = getFieldsToValidate(nextStep)
        methods.clearErrors(nextStepFields)
      }
    } else {
      setFormError('Please fix the errors before proceeding.')
      toast.error('There are validation errors. Please check the form.')
    }
  }
  const handleStepChange = (step) => {
    // Clear errors for fields not in the current step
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
        return <Step1BasicInfo categories={categories} />
      case 2:
        return <Step2EventDetails />
      case 3:
        return <Step3Location />
      case 4:
        return <Step4Tickets />
      case 5:
        return <Step5AdditionalInfo />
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
        <>
          <StepNavigation
            currentStep={currentStep}
            setCurrentStep={handleStepChange}
          />
        </>
      )}{' '}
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
                  {currentStep < 5 ? (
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
