'use client'

import React from 'react'
import { use } from 'react'
import Head from 'next/head'
import { useGetEventById } from '@/api/react-query/queries'

const EventDetails = ({ params }) => {
  const { eventId } = use(params)
  const { data: event, isLoading, error } = useGetEventById(eventId)

  if (isLoading) {
    return (
      <div className='flex justify-center items-center h-screen'>
        <p>Loading...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className='flex justify-center items-center h-screen'>
        <p>{error}</p>
      </div>
    )
  }

  return (
    <>
      <Head>
        <title>{event.title || 'Event Details'}</title>
        <meta
          name='description'
          content={event.description || 'Discover events near you!'}
        />
        <meta property='og:title' content={event.title || 'Event Details'} />
        <meta
          property='og:description'
          content={event.description || 'Discover events near you!'}
        />
        <meta property='og:type' content='website' />
        <meta
          property='og:url'
          content={`https://eventdtl.in/event/${event._id || ''}`}
        />
      </Head>

      <main className='max-w-3xl mx-auto p-6'>
        <h1 className='text-3xl font-bold'>
          {event.title || 'Untitled Event'}
        </h1>
        <p className='mt-4'>
          {event.description || 'No description available.'}
        </p>
        <p className='mt-2 text-gray-600'>
          {`Location: ${event.location || 'Location not specified'}`}
        </p>
      </main>
    </>
  )
}

export default EventDetails
