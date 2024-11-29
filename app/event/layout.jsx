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

  const { globalMessage, statusCode } = useSelector((state) => state.auth)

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
      <main className='min-h-screen inset-0 bg-[radial-gradient(#838485_0.1px,transparent_1px)] [background-size:8px_8px]'>
        <div>{children}</div>
      </main>
      <Footer />
    </div>
  )
}

export default withAuth(MainLayout)
