import Navbar from '@/components/layout/navbar/navbar'

const ProfileLayout = ({ children }) => {
  return (
    <div>
      <Navbar className='sticky top-0 z-50 w-full' />
      <main className='min-h-screen'>
        <div>{children}</div>
      </main>
    </div>
  )
}

export default ProfileLayout
