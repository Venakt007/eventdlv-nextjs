"use client"

import { useGetAllPublisedEvent } from "@/api/react-query/queries"
import {
  categoryFilters,
  defaultFilters,
  priceFilters,
  upcomingFilters,
} from "@/utils/filters"
import Sidebar from "./components/Sidebar"
import EventList from "./components/EventList"
import Head from "next/head"
import { Hero } from "./components/Hero"
import { Category } from "./components/Category"
import { CardSkeleton } from "@/components/shared/CardSkeleton"
import UpComingList from "./components/UpComingList"
import UpComingSidebar from "./components/UpComingSidebar"

function Home() {
  const {
    data: categoryEvents,
    isLoading: categoryloading,
    error: categoryerror,
  } = useGetAllPublisedEvent(categoryFilters)

  const {
    data: upcomingEvents,
    isLoading: upcomingloading,
    error: upcomingerror,
  } = useGetAllPublisedEvent(defaultFilters)

  const {
    data: priceEvents,
    isLoading: priceloading,
    error: priceerror,
  } = useGetAllPublisedEvent(priceFilters)

  return (
    <>
      <Head>
        <title>EventDTL - Discover and Join Exciting Events</title>
        <meta
          name="description"
          content="Explore upcoming events tailored for your interests. Find categories, prices, and more."
        />
        <meta
          property="og:title"
          content="EventDTL - Discover and Join Exciting Events"
        />
        <meta
          property="og:description"
          content="Explore upcoming events tailored for your interests. Find categories, prices, and more."
        />
        <meta property="og:type" content="website" />
      </Head>
      <Hero />
      <Category />
      <UpComingSidebar title="Upcoming Events">
        {upcomingloading ? (
          <CardSkeleton count={6} />
        ) : (
          <UpComingList events={upcomingEvents} />
        )}
      </UpComingSidebar>

      <Sidebar title="Music Events">
        {categoryloading ? (
          <CardSkeleton count={6} />
        ) : (
          <EventList events={categoryEvents} />
        )}
      </Sidebar>

      <Sidebar title="Event under 500">
        {priceloading ? (
          <CardSkeleton count={6} />
        ) : (
          <EventList events={priceEvents} />
        )}
      </Sidebar>
    </>
  )
}
export default Home
