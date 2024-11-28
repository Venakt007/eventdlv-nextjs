import { useQuery } from '@tanstack/react-query'
import { getAllPublishedEvents, getEventById } from '../event'

//------------------Event Routes Start------------------//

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
