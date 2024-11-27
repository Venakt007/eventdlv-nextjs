import { useQuery } from '@tanstack/react-query'
import { getAllPublishedEvents } from '../event'

//------------------Event Routes Start------------------//

// Get All Events
export const useGetAllEvent = (filters) => {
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

//------------------Event Routes End------------------//
