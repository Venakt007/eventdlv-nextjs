'use client'

import Navbar from '@/components/layout/navbar/navbar'
import Footer from '@/components/layout/footer/footer'
import Loader2 from '@/components/ui/Loader2'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { clearAuthMessage } from '@/store/slices/authSlice'

const MainLayout = ({ children }) => {
  const { currentLoading } = useSelector((state) => state.auth)

  const dispatch = useDispatch()
  const router = useRouter()

  const { globalMessage } = useSelector((state) => state.auth)

  useEffect(() => {
    if (globalMessage) {
      toast.info(globalMessage)
      dispatch(clearAuthMessage())
      router.push('/auth/signin')
    }
  }, [globalMessage])

  if (currentLoading) {
    return (
      <div className='flex items-center justify-center h-screen'>
        <Loader2 />
      </div>
    )
  }
  return (
    <div>
      <Navbar className='sticky top-0 z-50 w-full' />
      <main className='min-h-screen'>
        <div>{children}</div>
      </main>
      <Footer />
    </div>
  )
}

export default MainLayout
