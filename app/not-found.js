import React from 'react'

export default function NotFound() {
  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100 font-sans'>
      <div className='text-center p-8 bg-white shadow-xl rounded-lg'>
        <h2 className='text-4xl font-bold text-gray-800 mb-4'>
          Page Not Found
        </h2>
        <p className='text-xl text-gray-600 mb-6'>
          Could not find requested resource
        </p>
        <a
          href='/'
          className='inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded transition duration-300'
        >
          Go Home
        </a>
      </div>
    </div>
  )
}
