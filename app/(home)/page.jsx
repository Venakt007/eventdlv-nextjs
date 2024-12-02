'use client'

import { useGetAllPublisedEvent } from '@/api/react-query/queries'
import {
  categoryFilters,
  defaultFilters,
  priceFilters,
  upcomingFilters,
} from '@/utils/filters'
import Sidebar from './components/Sidebar'
import EventList from './components/EventList'
import Head from 'next/head'
import { Hero } from './components/Hero'

function Home() {
  const {
    data: categoryEvents,
    isLoading: categoryloading,
    error: categoryerror,
  } = useGetAllPublisedEvent(categoryFilters)

  const {
    data: priceEvents,
    isLoading: priceloading,
    error: priceerror,
  } = useGetAllPublisedEvent(priceFilters)

  const {
    data: upcomingEvents,
    isLoading: upcomingloading,
    error: upcomingerror,
  } = useGetAllPublisedEvent(defaultFilters)

  console.log(upcomingEvents)

  return (
    <>
      <Head>
        <title>EventDTL - Discover and Join Exciting Events</title>
        <meta
          name='description'
          content='Explore upcoming events tailored for your interests. Find categories, prices, and more.'
        />
        <meta
          property='og:title'
          content='EventDTL - Discover and Join Exciting Events'
        />
        <meta
          property='og:description'
          content='Explore upcoming events tailored for your interests. Find categories, prices, and more.'
        />
        <meta property='og:type' content='website' />
      </Head>
      <Hero />
      <div className='flex flex-col items-left font-sans px-4 py-4'>
        <Sidebar title='Upcoming Events'>
          {upcomingloading ? (
            <p>Loading events...</p>
          ) : (
            <EventList events={upcomingEvents} />
          )}
        </Sidebar>

        <Sidebar title='Music Events'>
          {categoryloading ? (
            <p>Loading events...</p>
          ) : (
            <EventList events={categoryEvents} />
          )}
        </Sidebar>

        <Sidebar title='Event under 500'>
          {priceloading ? (
            <p>Loading events...</p>
          ) : (
            <EventList events={priceEvents} />
          )}
        </Sidebar>
      </div>
    </>
  )
}
export default Home
