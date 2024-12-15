'use client'

import Navbar from '@/components/layout/navbar/navbar'
import Footer from '@/components/layout/footer/footer'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { clearAuthMessage } from '@/store/slices/authSlice'
import withAuth from '@/hooks/withAuth'
import backgroundImage from 'assets/bg-images/cover1.png'

const MainLayout = ({ children }) => {
  const dispatch = useDispatch()
  const router = useRouter()
  const { user } = useSelector((state) => state.auth)

  const { globalMessage, statusCode } = useSelector((state) => state.auth)

  if (user.userType === 'orgInreview') {
    toast.info('Your Application is under review')
    router.push('/organiser/dashboard/settings/application')
  }

  useEffect(() => {
    if (globalMessage && statusCode === 202) {
      toast.info(globalMessage)
      dispatch(clearAuthMessage())
      router.push('/auth/signin')
    }
  }, [globalMessage])
  const backgroundImageStyle = {
    backgroundImage: `url('${backgroundImage.src}')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  }
  return (
    <div>
      <Navbar className='sticky top-0 z-50 w-full' />
      <main className='min-h-screen '>
        <div>{children}</div>
      </main>
      <Footer />
    </div>
  )
}

export default withAuth(MainLayout)
