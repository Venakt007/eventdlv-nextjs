import { useQuery } from '@tanstack/react-query'
import {
  createEvent,
  getAllEventById,
  getAllPublishedEvents,
  getEventById,
} from '../event'
import { useMutation } from '@tanstack/react-query'
import { applyOrganise, applyOrganiser } from '../organiser'
import { toast } from 'sonner'

//------------------Event Routes Start------------------//

// Create Event
export const useCreateEvent = () => {
  return useMutation({
    mutationFn: (data) => createEvent(data),
    onSuccess: (data) => {
      console.log('Event created successfully', data)
    },
    onError: (error) => {
      toast.error(error.message)
      console.error('Error creating Event:', error)
    },
  })
}

// Get All Published Events
export const useGetAllPublisedEvent = (filters) => {
  return useQuery({
    queryKey: ['allEvent', filters],
    queryFn: () => getAllPublishedEvents(filters),
    onSuccess: (data) => {
      console.log('Events fetched successfully:', data)
    },
    onError: (error) => {
      console.error('Error fetching Events:', error)
    },
  })
}

// Event By ID
export const useGetEventById = (id) => {
  return useQuery({
    queryKey: ['eventbyid', id],
    queryFn: () => getEventById(id),
    enabled: !!id,
    onSuccess: (data) => {
      console.log('Event fetched successfully:', data)
    },
    onError: (error) => {
      console.error('Error fetching Event:', error)
    },
  })
}

//------------------Event Routes End------------------//

//------------------Organiser Routes Start----------------//

export const useApplyOrganiser = () => {
  return useMutation({
    mutationFn: async (data) => {
      return await applyOrganiser(data)
    },
    onSuccess: (response) => {
      console.log(response)
    },
    onError: (error) => {
      console.error('Organiser application error:', error)
    },
  })
}

// Get All Events By Organiser ID
export const useGetAllEventByOrgId = (id) => {
  return useQuery({
    queryKey: ['eventbyorgid', id],
    queryFn: () => getAllEventById(id),
    enabled: !!id,
    onSuccess: (data) => {
      console.log('All Events fetched successfully:', data)
    },
    onError: (error) => {
      console.error('Error fetching Events:', error)
    },
  })
}

//------------------Organiser Routes End------------------//
