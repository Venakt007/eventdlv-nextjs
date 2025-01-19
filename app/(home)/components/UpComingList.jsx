import UpcomingEvent from "@/components/shared/UpcomingEvent"
import React from "react"

const UpComingList = ({ events }) => {
  const eventList = events?.data?.events

  if (!Array.isArray(eventList)) {
    return <p className="text-red-500">No events available.</p>
  }

  return (
    <>
      {eventList.map((event) => (
        <UpcomingEvent key={event._id} event={event} />
      ))}
    </>
  )
}

export default UpComingList
