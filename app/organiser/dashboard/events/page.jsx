'use client'

import { useGetAllEventByOrgId } from '@/api/react-query/queries'
import React from 'react'
import { useSelector } from 'react-redux'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

const OrgEvent = () => {
  const { user } = useSelector((state) => state.auth)
  const {
    data: eventsData,
    isLoading,
    error,
  } = useGetAllEventByOrgId(user?.organiser?._id)

  console.log(eventsData)

  if (isLoading) {
    return (
      <div className='flex items-center justify-center min-h-screen'>
        Loading events...
      </div>
    )
  }

  if (error) {
    return (
      <div className='flex items-center justify-center min-h-screen text-red-500'>
        Error loading events
      </div>
    )
  }

  return (
    <div className='org-events-page p-4'>
      <h2 className='text-3xl font-bold text-gray-800 mb-6'>My Events</h2>

      {eventsData?.data && eventsData?.data.length > 0 ? (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Price</TableHead>
            </TableRow>
          </TableHeader>
          <TableCaption>Your upcoming events are listed below.</TableCaption>
          <TableBody>
            {eventsData.data.map((event) => (
              <TableRow key={event._id} className='hover:bg-gray-50'>
                <TableCell className='font-medium'>{event.title}</TableCell>
                <TableCell>
                  {new Date(event.eventStartDate).toLocaleDateString()}
                </TableCell>
                <TableCell>{event.city}</TableCell>
                <TableCell>{event.category}</TableCell>
                <TableCell>
                  {event.priceRange?.min
                    ? `$${event.priceRange.min.toFixed(2)}`
                    : 'Free'}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <div className='text-gray-500'>No events found</div>
      )}
    </div>
  )
}

export default OrgEvent
