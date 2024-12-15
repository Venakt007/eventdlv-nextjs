'use client'

import React from 'react'
import {
  FaHome,
  FaTicketAlt,
  FaCalendarAlt,
  FaUsers,
  FaCog,
  FaQuestionCircle,
  FaSignOutAlt,
  FaList,
} from 'react-icons/fa'
import { useSelector } from 'react-redux'
import Link from 'next/link'

const OrganiserSidebar = () => {
  const { user } = useSelector((state) => state.auth)

  console.log(user)

  const imageUrl = user?.organiser.organiserLogo || profilePicture
  const organizerName = user?.organiser.fullName || 'Organizer Name'

  const getLinkClass = (path) => {
    return location.pathname === path
      ? 'flex items-center p-2 mb-2 text-white bg-gray-500 rounded'
      : 'flex items-center p-2 mb-2 text-gray-700 hover:bg-gray-200 rounded'
  }

  return (
    <div className='flex flex-col w-full md:w-1/5 max-w-[70px] md:max-w-[200px] min-h-screen p-4 bg-gray-100 shadow-lg font-sans'>
      <div className='flex flex-col items-start mb-8'>
        <Link href='/' className='mb-10'>
          <div className='text-xs md:text-lg font-semibold'>
            <span className='text-black'>Event</span>
            <span className='text-[#8dbab5]'>DTL.</span>
          </div>
        </Link>
        <div className='flex flex-col items-start md:flex-row md:items-center mb-4'>
          <img
            src={imageUrl}
            alt='Organizer'
            className='w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-gray-300'
          />
          <div className='ml-2 text-xs md:text-sm font-medium hidden md:block'>
            {organizerName}
          </div>
        </div>
      </div>

      <nav className='flex flex-col flex-grow'>
        <Link
          href='/organiser/dashboard/overview'
          className={getLinkClass('/organizer/dashboard')}
        >
          <FaHome className=' w-5 h-5 md:mr-2' />
          <span className='hidden md:inline'>Dashboard</span>
        </Link>
        <Link href='overview' className={getLinkClass('/organizer/overview')}>
          <FaList className=' w-5 h-5 md:mr-2' />
          <span className='hidden md:inline'>Overview</span>
        </Link>
        <Link href='tickets' className={getLinkClass('/organizer/tickets')}>
          <FaTicketAlt className=' w-5 h-5 md:mr-2' />
          <span className='hidden md:inline'>Tickets</span>
        </Link>
        <Link
          href='org-events'
          className={getLinkClass('/organizer/org-events')}
        >
          <FaCalendarAlt className=' w-5 h-5 md:mr-2' />
          <span className='hidden md:inline'>Events</span>
        </Link>
        <Link href='community' className={getLinkClass('/organizer/community')}>
          <FaUsers className=' w-5 h-5 md:mr-2' />
          <span className='hidden md:inline'>Community</span>
        </Link>
        <Link href='settings' className={getLinkClass('/organizer/settings')}>
          <FaCog className=' w-5 h-5 md:mr-2' />
          <span className='hidden md:inline'>Settings</span>
        </Link>

        <div className='mb-20'></div>

        <Link href='help' className={getLinkClass('/organizer/help')}>
          <FaQuestionCircle className=' w-5 h-5 md:mr-2' />
          <span className='hidden md:inline'>Help</span>
        </Link>
        <Link href='' className={getLinkClass('/organizer/logout')}>
          <FaSignOutAlt className=' w-5 h-5 md:mr-2' />
          <span className='hidden md:inline'>Logout</span>
        </Link>
      </nav>
    </div>
  )
}

export default OrganiserSidebar
