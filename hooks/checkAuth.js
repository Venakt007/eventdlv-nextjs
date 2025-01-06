'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import { clearAuthMessage, fetchUserData } from '@/store/slices/authSlice'
import Loader2 from '@/components/ui/Loader2'
import { fetchLocationByCoords } from '@/store/slices/locationSlice'

const checkAuth = (WrappedComponent) => {
  return (props) => {
    const router = useRouter()
    const dispatch = useDispatch()
    const { isAuthenticated, globalMessage, currentLoading } = useSelector(
      (state) => state.auth
    )

    //--------------Location-----------------
    // Fetch location based on coordinates
    useEffect(() => {
      const fetchLocation = async () => {
        if ('geolocation' in navigator) {
          navigator.geolocation.getCurrentPosition(
            (position) => {
              const { latitude, longitude } = position.coords
              dispatch(fetchLocationByCoords({ lat: latitude, lon: longitude }))
            },
            (error) => {
              console.error('Error fetching location:', error)
            },
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
          )
        } else {
          console.error('Geolocation is not available in this browser.')
        }
      }

      fetchLocation()
    }, [dispatch])
    useEffect(() => {
      dispatch(fetchUserData())
    }, [dispatch])

    useEffect(() => {
      const checkAuth = async () => {
        if (!isAuthenticated && !currentLoading) {
          if (globalMessage) {
            // toast.info(globalMessage)
            dispatch(clearAuthMessage())
          }
        }
      }
      checkAuth()
    }, [isAuthenticated, currentLoading, dispatch, router])

    if (currentLoading) {
      return (
        <div className='loader-container'>
          <Loader2 />
        </div>
      )
    }
    return <WrappedComponent {...props} />
  }
}

export default checkAuth
