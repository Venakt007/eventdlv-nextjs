// utils/withAuth.js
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
        if (!isAuthenticated && !loading) {
          toast.info(message)
          router.push('/auth/signin')
          dispatch(clearAuthMessage())
        }
      }
      checkAuth()
    }, [isAuthenticated, loading, dispatch, router])

    return <WrappedComponent {...props} />
  }
}

export default withAuth
