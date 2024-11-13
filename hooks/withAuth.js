import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'sonner'
import { clearAuthMessage } from '@/store/slices/authSlice'

const withAuth = (WrappedComponent) => {
  return (props) => {
    const router = useRouter()
    const dispatch = useDispatch()
    const { isAuthenticated, loading, message } = useSelector(
      (state) => state.auth
    )

    useEffect(() => {
      const checkAuth = async () => {
        setTimeout(() => {
          if (!isAuthenticated && !loading) {
            if (message) {
              console.log(message)
              toast.info(message)
              dispatch(clearAuthMessage())
              router.push('/auth/signin')
            }
          }
        }, 1000)
      }
      checkAuth()
    }, [isAuthenticated, loading, dispatch, router, message])

    return <WrappedComponent {...props} />
  }
}

export default withAuth
