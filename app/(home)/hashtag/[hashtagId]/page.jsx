'use client'
import React, { use, useEffect, useState } from 'react'
import { useGetEventByHashtag } from '@/api/react-query/queries';
import EventCard from '@/components/shared/EventCard'
import { CardSkeleton } from '@/components/shared/CardSkeleton'

import {
  Pagination,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
  PaginationContent,
} from '@/components/ui/pagination'

const MUSIC =
  'https://res.cloudinary.com/dphwk3hos/image/upload/v1727236152/7664598_qstuwp.jpg'

const HashtagPage = ({params}) => {
    const {hashtagId} = use(params)
    const [randomColor, setRandomColor] = useState('');
    const { data: eventData, isLoading, error } = useGetEventByHashtag(hashtagId)
     // Function to generate random color
    const getRandomColor = () => {
      return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    };
  
    // Set random color on component mount
    useEffect(() => {
      setRandomColor(getRandomColor());
    }, []);

  return (
    <div className='bg-gray-100 min-h-screen'>
      {/* Header and Search section */}
      <div
        className='relative w-full h-[130px] bg-cover bg-center'
        style={{
          backgroundImage: `url(${MUSIC})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Overlay div for the dark effect */}
     
        <div className='absolute inset-0 bg-black opacity-30'></div>
        <div className='absolute inset-0 flex flex-col items-left justify-center text-white p-4'>
          <h1 className='text-5xl'>
                #{eventData?.hashtagName}
          </h1>
        </div> 
      </div>
     

      <div className='flex flex-col lg:flex-row lg:mt-10 lg:ml-10'>
        {/* Filters Section */}
        {/* <div className='w-full lg:w-1/6 p-5'>
          <div className='flex flex-wrap gap-4 mb-6'>
         
          </div>
        </div> */}

        <div className='w-full lg:w-3/4 p-5'>

          {/* Events Display */}
          {
            eventData?.events?.length > 0 ? (
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-6'>
              {eventData?.events?.map((event, idx) => (
                <EventCard key={idx} event={event} />
              ))}
            </div>
          ) : (
            <p className='text-center text-xl mt-10'>No events found.</p>
          )}

        </div>
      </div>
    </div>
  )
}

export default HashtagPage
