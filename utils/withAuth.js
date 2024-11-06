// utils/withAuth.js
import { useEffect } from 'react'
import { useRouter } from 'next/router'

const withAuth = (WrappedComponent) => {
  return (props) => {
    const router = useRouter()

    useEffect(() => {
      if (!getAccessToken()) {
        router.push('/auth/login')
      }
    }, [router])

    return <WrappedComponent {...props} />
  }
}

export default withAuth
