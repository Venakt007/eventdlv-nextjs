import React from 'react'
import { Skeleton } from '../ui/skeleton'

export const EventSkeleton = () => {
  return (
    <>
      <div className='flex flex-col lg:flex-row bg-white'>
        {/* Left Section Skeleton */}
        <div className='lg:w-3/5 lg:pr-10 mb-1'>
          <Skeleton className='h-[300px] w-full rounded-3xl' />
          <Skeleton className='h-6 w-[70%] mt-4' />
          <Skeleton className='h-4 w-[90%]' />
          <Skeleton className='h-4 w-[80%]' />
          <Skeleton className='h-4 w-[85%]' />
          <Skeleton className='h-4 w-[50%]' />
        </div>

        {/* Right Section Skeleton */}
        <div className='lg:w-2/5 lg:pl-10'>
          <Skeleton className='h-10 w-[40%] mb-2' />
          <Skeleton className='h-6 w-full' />
          <Skeleton className='h-6 w-[90%]' />
          <Skeleton className='h-6 w-[80%]' />
          <Skeleton className='h-6 w-[85%]' />
          <Skeleton className='h-6 w-[50%]' />
        </div>
      </div>
    </>
  )
}
