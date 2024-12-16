'use client'

import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import {
  clearAuthMessage,
  fetchUserData,
  routingDone,
} from '@/store/slices/authSlice'
import { toast } from 'sonner'
import Loader2 from '@/components/ui/Loader2'

const withOrg = (Component) => {
  return (props) => {
    const router = useRouter()
    const dispatch = useDispatch()
    const { isAuthenticated, globalMessage, currentLoading, user } =
      useSelector((state) => state.auth)
    const istoast = useRef(false)

    // Fetch user data on component mount
    useEffect(() => {
      dispatch(fetchUserData())
    }, [dispatch])

    useEffect(() => {
      const checkAuth = async () => {
        if (!isAuthenticated && !currentLoading) {
          if (globalMessage) {
            toast.info(globalMessage)
            dispatch(clearAuthMessage())
            router.push('/auth/signin')
          }
        }
      }
      checkAuth()
    }, [isAuthenticated, currentLoading, globalMessage, dispatch, router])

    // Organizer-specific routing
    useEffect(() => {
      const handleOrganizerRouting = () => {
        if (!user) return

        switch (user.userType) {
          case 'normal':
            toast.info('Apply For Organizer Profile')
            router.push('/organiser/apply')
            istoast.current = true
            break
          case 'organiser':
            router.push('/event/create-event')
            istoast.current = true
            break
          case 'orgInreview':
            router.push('/organiser/dashboard/settings/application')
            istoast.current = true
            break
          case 'orgRejected':
            toast.warning('Organizer Application is Rejected')
            router.push('/')
            istoast.current = true
            break
          default:
            istoast.current = true
        }
      }

      if (!currentLoading && user && !istoast.current) {
        handleOrganizerRouting()
      }
    }, [user, router, currentLoading])

    if (currentLoading || (!currentLoading && !isAuthenticated)) {
      return (
        <div className='loader-container'>
          <Loader2 />
        </div>
      )
    }

    return <Component {...props} />
  }
}

export default withOrg
