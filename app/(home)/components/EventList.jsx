import EventCard from "@/components/shared/EventCard"
import React from "react"

const EventList = ({ events }) => {
  const eventList = events?.data?.events

  console.log(events)

  if (!Array.isArray(eventList)) {
    return <p className="text-red-500">No events available.</p>
  }

  return (
    <>
      {eventList.map((event) => (
        <EventCard key={event._id} event={event} />
      ))}
    </>
  )
}

export default EventList
