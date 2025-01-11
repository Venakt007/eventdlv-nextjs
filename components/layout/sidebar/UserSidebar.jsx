'use client'

import React, { useState } from 'react'
import { FaChevronDown, FaChevronRight } from 'react-icons/fa'
import Link from 'next/link'

const UserSidebar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isAccountOpen, setIsAccountOpen] = useState(false)

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  const toggleAccountDropdown = () => {
    setIsAccountOpen(!isAccountOpen)
  }

  const handleLinkClick = () => {
    setIsSidebarOpen(false)
  }

  return (
    <>
      {/* Toggle button for small screens */}
      <button
        className='fixed top-20 left-2 md:hidden z-50 bg-gray-500 p-2 text-white rounded-full shadow-md font-sans'
        onClick={toggleSidebar}
      >
        <FaChevronRight
          className={`transform ${isSidebarOpen ? 'rotate-180' : 'rotate-0'}`}
        />
      </button>

      {/* Sidebar */}
      <nav
        className={`fixed  font-sans font-semibold left-0 top-0 h-full p-5 bg-white shadow-lg md:relative md:w-1/5 text-black transition-transform transform ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 md:mr-4 md:rounded-lg z-40`}
        style={{
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          borderRadius: 'inherit',
        }}
      >
        <div className='bg-opacity-50 mt-24 md:mt-0'>
          <ul>
            {/* Account Dropdown */}
            <li className='relative'>
              <button
                onClick={toggleAccountDropdown}
                className='flex justify-between items-center w-full p-2 hover:text-gray-400'
              >
                Account
                <FaChevronDown
                  className={`ml-2 transform transition-transform ${
                    isAccountOpen ? 'rotate-180' : 'rotate-0'
                  }`}
                  style={{ color: 'orange' }}
                />
              </button>
              {isAccountOpen && (
                <ul className='pl-4 mt-2 space-y-2'>
                  <li>
                    <Link
                      href='/profile/account/info'
                      className='block p-2 hover:text-gray-400'
                      onClick={handleLinkClick}
                    >
                      Personal Info
                    </Link>
                  </li>
                  <li>
                    <Link
                      href='/profile/account/changePassword'
                      className='block p-2 hover:text-gray-400'
                      onClick={handleLinkClick}
                    >
                      Change Password
                    </Link>
                  </li>
                </ul>
              )}
            </li>
            <li>
              <Link
                href='/dignitary'
                className='block p-2 hover:text-gray-400'
                onClick={handleLinkClick}
              >
                Dignitary
              </Link>
            </li>
            <li>
              <Link
                href='/my-tickets'
                className='block p-2 hover:text-gray-400'
                onClick={handleLinkClick}
              >
                My Tickets
              </Link>
            </li>
            <li>
              <Link
                href='/following'
                className='block p-2 hover:text-gray-400'
                onClick={handleLinkClick}
              >
                Following
              </Link>
            </li>
            <li>
              <Link
                href='/liked'
                className='p-2 hover:text-gray-400 flex items-center space-x-2'
                onClick={handleLinkClick}
              >
                <span>Liked</span>
              </Link>
            </li>
            <li>
              <Link
                href='/gallery'
                className='block p-2 hover:text-gray-400'
                onClick={handleLinkClick}
              >
                Gallery
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </>
  )
}

export default UserSidebar
