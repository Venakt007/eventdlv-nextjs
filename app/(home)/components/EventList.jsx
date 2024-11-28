import EventCard from '@/components/shared/EventCard'
import Link from 'next/link'
import React from 'react'

const EventList = ({ events }) => {
  const eventList = events?.data?.events

  if (!Array.isArray(eventList)) {
    console.error('Invalid data: events is not an array', events)
    return <p className='text-red-500'>No events available.</p>
  }

  return (
    <div className='space-y-4'>
      {eventList.map((event) => (
        <EventCard event={event} />
      ))}
    </div>
  )
}

export default EventList
