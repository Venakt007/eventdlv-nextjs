'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import { clearAuthMessage, fetchUserData } from '@/store/slices/authSlice'
import { toast } from 'sonner'
import Loader2 from '@/components/ui/Loader2'

const withAuth = (WrappedComponent) => {
  return (props) => {
    const router = useRouter()
    const dispatch = useDispatch()
    const { isAuthenticated, globalMessage, currentLoading } = useSelector(
      (state) => state.auth
    )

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
    }, [isAuthenticated, currentLoading, dispatch, router])

    if (currentLoading || (!currentLoading && !isAuthenticated)) {
      return (
        <div className='loader-container'>
          <Loader2 />
        </div>
      )
    }
    return <WrappedComponent {...props} />
  }
}

export default withAuth
