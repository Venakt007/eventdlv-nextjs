'use client'
import React from 'react'
import locationIcon from 'assets/icons/location1.svg'
import dateIcon from 'assets/icons/calender1.svg'
import currencyIcon from 'assets/icons/currency.svg'
import groupIcon2 from 'assets/icons/group.svg'
import profileIcon from '@/assets/profile/profile-pic.png'

import { format, isValid, parseISO } from 'date-fns'
import { PiHeartFill } from 'react-icons/pi'
import Image from 'next/image'
import Link from 'next/link'
import { CldImage } from 'next-cloudinary'

const EventCard = ({ event }) => {
  // Safely truncate text
  const truncateText = (text, wordLimit) => {
    if (!text || typeof text !== 'string') return ''
    const words = text.split(' ')
    return words.length > wordLimit
      ? words.slice(0, wordLimit).join(' ') + '...'
      : text
  }

  // Safely format date
  const formatEventDate = (dateString) => {
    try {
      // Parse the date and check if it's valid
      const parsedDate = parseISO(dateString)

      // If date is invalid, return a default string
      if (!isValid(parsedDate)) {
        return 'Date Not Available'
      }

      // Format the valid date
      return format(parsedDate, 'EEEE, MMM d, yyyy h:mm a')
    } catch (error) {
      console.error('Date formatting error:', error)
      return 'Date Not Available'
    }
  }

  const imagesData = {
    locationIcon,
    dateIcon,
    currencyIcon,
  }

  // Safely get event price
  const getEventPrice = () => {
    // Handle cases where event or pricing info might be undefined
    if (!event) return 'Free'

    // Check if the event is paid
    if (event.isPaid) {
      // Check price range first
      if (
        event.priceRange &&
        (event.priceRange.min > 0 || event.priceRange.max > 0)
      ) {
        return `${Number(event.priceRange.min || 0).toFixed(2)}`
      }

      // Check ticket info if available
      if (event.ticketInfo && event.ticketInfo.length > 0) {
        return `${
          Number(event.ticketInfo[0]?.price || 0) > 0
            ? event.ticketInfo[0].price
            : 'Free'
        }`
      }

      // Fallback for paid events
      return 'Paid Event'
    }

    // If not a paid event
    return 'Free'
  }

  // Safely get location
  const getLocation = () => {
    if (!event) return 'Location Not Available'
    return truncateText(
      event.city || event.location || 'Location Not Specified',
      5
    )
  }

  // Safely get banner image
  const getBannerImage = () => {
    return event?.bannerImage || profileIcon
  }

  return (
    <div
      className={`group-component bg-white rounded-lg shadow-md overflow-hidden`}
    >
      <Link href={`/event/${event?._id || '#'}`}>
        <CldImage
          className='w-full h-48 object-cover'
          width='1080'
          height='1080'
          src={getBannerImage()}
          alt={event?.title || 'Event Image'}
        />
        <div className='px-4 font-semibold font-sans'>
          <div className='event-title'>
            {truncateText(event?.title || 'Untitled Event', 3)}
          </div>
          <div className='event-description'>
            {truncateText(event?.description || 'No description available', 3)}
          </div>
          <div className='event-info flex justify-between mt-2'>
            <div className='event-location flex items-center'>
              <Image
                src={imagesData.locationIcon}
                alt='Location Icon'
                className='mr-1'
              />
              <span>{getLocation()}</span>
            </div>
            <div className='event-date flex items-center'>
              <Image
                src={imagesData.dateIcon}
                alt='Calendar Icon'
                className='mr-1'
              />
              <span>
                {event?.eventStartDate
                  ? formatEventDate(event.eventStartDate)
                  : 'Date Not Available'}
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
