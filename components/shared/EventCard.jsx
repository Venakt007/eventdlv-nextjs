'use client'
import React from 'react'
import locationIcon from 'assets/icons/location1.svg'
import dateIcon from 'assets/icons/calender1.svg'
import currencyIcon from 'assets/icons/currency.svg'
import groupIcon2 from 'assets/icons/group.svg'
import profileIcon from '@/assets/profile/profile-pic.png'

import { format } from 'date-fns'
import { PiHeartFill } from 'react-icons/pi'
import Image from 'next/image'
import Link from 'next/link'
import { CldImage } from 'next-cloudinary'

const EventCard = ({ event }) => {
  const truncateText = (text, wordLimit) => {
    const words = text.split(' ')
    return words.length > wordLimit
      ? words.slice(0, wordLimit).join(' ') + '...'
      : text
  }

  const imagesData = {
    locationIcon,
    dateIcon,
    currencyIcon,
  }
  console.log(event)

  const getEventPrice = () => {
    // Check if the event is paid
    if (event.isPaid) {
      // Check price range first
      if (
        event.priceRange &&
        (event.priceRange.min > 0 || event.priceRange.max > 0)
      ) {
        return `${event.priceRange.min.toFixed(2)}`
      }

      // Check ticket info if available
      if (event.ticketInfo && event.ticketInfo.length > 0) {
        return `${event.ticketInfo[0].price || 'Free'}`
      }

      // Fallback for paid events
      return 'Paid Event'
    }

    // If not a paid event
    return 'Free'
  }

  return (
    <div
      className={`group-component bg-white rounded-lg shadow-md overflow-hidden`}
    >
      <Link href={`/event/${event._id}`}>
        <CldImage
          className='w-full h-48 object-cover'
          width='1080'
          height='1080'
          src={event.bannerImage || profileIcon}
          alt={event?.bannerImage || profileIcon}
        />
        <div className='px-4 font-semibold font-sans'>
          <div className='event-title'>{truncateText(event.title, 3)}</div>
          <div className='event-description'>
            {truncateText(event.description, 3)}
          </div>
          <div className='event-info flex justify-between mt-2'>
            <div className='event-location flex items-center'>
              <Image
                src={imagesData.locationIcon}
                alt='Location Icon'
                className='mr-1'
              />
              <span>{truncateText(event.city || event.location, 5)}</span>
            </div>
            <div className='event-date flex items-center'>
              <Image
                src={imagesData.dateIcon}
                alt='Calendar Icon'
                className='mr-1'
              />
              <span>
                {format(
                  new Date(event.eventStartDate),
                  'EEEE, MMM d, yyyy h:mm a'
                )}
              </span>
            </div>
          </div>
        </div>
      </Link>
      <div className='event-bottom px-4 pt-2 flex justify-between items-center '>
        <div className='event-price flex items-center'>
          <Image
            src={imagesData.currencyIcon}
            alt='Currency Icon'
            className='mr-1'
          />
          <span>{getEventPrice()}</span>
        </div>
        <div className='event-group-icons flex items-center space-x-2'>
          <div className='cursor-pointer transition-transform duration-300 hover:scale-110 rounded-full '>
            <PiHeartFill className='text-gray-500' size={35} />
          </div>

          <Image
            src={groupIcon2}
            alt='Share Event'
            className='cursor-pointer transition-transform duration-300 hover:scale-110'
          />
        </div>
      </div>
    </div>
  )
}

export default EventCard
