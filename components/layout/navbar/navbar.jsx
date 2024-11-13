// components/Navbar.js
'use client'

import Link from 'next/link'
import { useSelector, useDispatch } from 'react-redux'
import { clearAuthMessage, logoutUser } from '@/store/slices/authSlice'
import myTicketsIcon from 'assets/icons/ticket.svg'
import notificationIcon from 'assets/icons/notification.svg'
import profileIcon from 'assets/icons/profile.svg'
import createEventIcon from 'assets/icons/add.svg'
import menuIcon from 'assets/icons/menu.png'
import loginIcon from 'assets/icons/login.png'
import eventDTLLogo from 'assets/eventdtl/EventDTL-Logo-white.png'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

const Navbar = () => {
  const dispatch = useDispatch()
  const router = useRouter()

  const { globalMessage, isAuthenticated } = useSelector((state) => state.auth)

  if (globalMessage) {
    toast.info(globalMessage)
    dispatch(clearAuthMessage())
    router.push('/auth/signin')
  }
  const handleLogout = () => {
    dispatch(logoutUser())
  }

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)

  const profileMenuRef = useRef(null)
  const menuRef = useRef(null)

  useEffect(() => {
    if (!isAuthenticated) {
      setIsProfileMenuOpen(false)
    }
  }, [isAuthenticated])

  const toggleProfileMenu = (e) => {
    e.stopPropagation()
    if (isProfileMenuOpen == true) {
      console.log(isProfileMenuOpen)

      setIsProfileMenuOpen(false)
    } else if (isProfileMenuOpen == false) {
      setIsProfileMenuOpen(true)
    }
    setIsMenuOpen(false)
  }

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(e.target) &&
        menuRef.current &&
        !menuRef.current.contains(e.target)
      ) {
        setIsMenuOpen(false)
      }
    }

    const handleScroll = () => {
      setIsProfileMenuOpen(false)
      setIsMenuOpen(false)
    }

    document.addEventListener('click', handleClickOutside)
    window.addEventListener('scroll', handleScroll)

    return () => {
      document.removeEventListener('click', handleClickOutside)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const toggleMenu = () => setIsMenuOpen((prev) => !prev)

  const handleLinkClick = () => {
    setIsProfileMenuOpen(false)
    setIsMenuOpen(false)
  }

  return (
    <nav className='bg-[#2e2e2e] text-white px-4 lg:px-8 py-4 flex items-center justify-between font-sans font-semibold'>
      <Link href='/' onClick={handleLinkClick}>
        <div className='flex items-center space-x-5'>
          <Image
            src={eventDTLLogo}
            alt='Event DTL Logo'
            className='w-28 h-auto'
          />
        </div>
      </Link>

      <div className='md:hidden flex items-center' ref={menuRef}>
        {isAuthenticated && (
          <>
            <Link href='/user/create-event' onClick={handleLinkClick}>
              <button className='flex items-center space-x-1 mr-4 border-2 border-white rounded-full px-3 md:py-2 py-2'>
                <Image
                  src={createEventIcon}
                  alt='Create Event'
                  className='w-3 h-3'
                />
                <span className='text-xs'>Create an Event</span>
              </button>
            </Link>
            <button
              className='flex items-center space-x-2 mr-4'
              onClick={toggleProfileMenu}
            >
              <Image
                src={profileIcon}
                alt='Profile'
                className='w-7 h-7 rounded-full'
              />
            </button>
            <button onClick={toggleMenu}>
              <Image src={menuIcon} alt='Menu' className='w-8 h-8' />
            </button>
          </>
        )}

        {isProfileMenuOpen && (
          <div
            className='absolute right-0 top-16 w-48 bg-white text-black rounded-lg shadow-lg z-30'
            ref={profileMenuRef}
          >
            <ul>
              <li>
                <Link
                  href='/profile'
                  className='block px-4 py-2 hover:bg-gray-200'
                  onClick={handleLinkClick}
                >
                  Profile
                </Link>
              </li>
              <li>
                <Link
                  href='/organizer'
                  className='block px-4 py-2 hover:bg-gray-200'
                  onClick={handleLinkClick}
                >
                  Organizer
                </Link>
              </li>
              <li>
                <button
                  onClick={handleLogout}
                  className='block w-full text-left px-4 py-2 hover:bg-gray-200'
                >
                  Logout
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>

      <div
        className={`${
          isMenuOpen ? 'block' : 'hidden'
        } md:hidden flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4 absolute md:static top-16 left-0 w-full md:w-auto bg-[#2e2e2e] md:bg-transparent rounded-b-2xl p-4 transition-transform ease-in-out duration-300 z-20`}
      >
        {isAuthenticated && (
          <>
            <Link href='/user/my-tickets' onClick={handleLinkClick}>
              <button className='flex items-center space-x-2'>
                <Image
                  src={myTicketsIcon}
                  alt='My Tickets'
                  className='w-5 h-5'
                />
                <span className='text-sm'>Tickets</span>
              </button>
            </Link>

            <Link href='/user/notification' onClick={handleLinkClick}>
              <button className='flex items-center space-x-2'>
                <Image
                  src={notificationIcon}
                  alt='Notifications'
                  className='w-5 h-5'
                />
                <span className='text-sm'>Notifications</span>
              </button>
            </Link>
          </>
        )}
      </div>

      {isAuthenticated ? (
        <div className='hidden md:flex items-center space-x-2'>
          <div className='flex items-center space-x-6'>
            <Link href='/user/create-event' onClick={handleLinkClick}>
              <button className='flex items-center space-x-2 border-2 border-white rounded-full px-4 md:py-2 py-2'>
                <Image
                  src={createEventIcon}
                  alt='Create Event'
                  className='w-4 h-4'
                />
                <span className='text-sm'>Create an Event</span>
              </button>
            </Link>
            <Link href='/user/my-tickets' onClick={handleLinkClick}>
              <button className='relative flex items-center space-x-2'>
                <Image
                  src={myTicketsIcon}
                  alt='My Tickets'
                  className='w-5 h-5'
                />
                <span className='text-sm'>Tickets</span>
              </button>
            </Link>

            <Link href='/user/notification' onClick={handleLinkClick}>
              <button className='relative flex items-center space-x-2'>
                <span className='absolute -top-1 left-5 flex h-3 w-3'>
                  <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75'></span>
                  <span className='relative inline-flex rounded-full h-3 w-3 bg-sky-500'></span>
                </span>

                <Image
                  src={notificationIcon}
                  alt='Notifications'
                  className='w-5 h-5'
                />
                <span className='text-sm'>Notifications</span>
              </button>
            </Link>
          </div>

          <button
            className='flex items-center space-x-2 pl-4'
            onClick={toggleProfileMenu}
          >
            <Image
              src={profileIcon}
              alt='Profile'
              className='w-7 h-7 rounded-full'
            />
          </button>

          {isProfileMenuOpen && (
            <div
              className='absolute right-0 top-16 w-48 bg-white text-black rounded-lg shadow-lg z-30'
              ref={profileMenuRef}
            >
              <ul>
                <li>
                  <Link
                    href='/profile'
                    className='block px-4 py-2 hover:bg-gray-200'
                    onClick={handleLinkClick}
                  >
                    Profile
                  </Link>
                </li>
                <li>
                  <Link
                    href='/organizer'
                    className='block px-4 py-2 hover:bg-gray-200'
                    onClick={handleLinkClick}
                  >
                    Organizer
                  </Link>
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className='block w-full text-left px-4 py-2 hover:bg-gray-200'
                  >
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      ) : (
        <Link href='/auth/signin'>
          <button className='flex items-center space-x-2 px-4 py-2'>
            <Image src={loginIcon} alt='Login' className='w-5 h-5' />
            <span className='text-sm'>Login</span>
          </button>
        </Link>
      )}
    </nav>
  )
}

export default Navbar
