"use client"
import React from "react"
import Link from "next/link"

const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text
  return `${text.substring(0, maxLength)}...`
}

const profileIcon = "/path/to/default/profileIcon.png" // Replace with actual default icon path

const UpcomingEvent = ({ event }) => {
  const getLocation = () => {
    if (!event) return "Location Not Available"
    return truncateText(event.city || event.location || "Not Specified", 25)
  }

  const getBannerImage = () => {
    return event?.bannerImage || profileIcon
  }

  return (
    <div
      className="upcoming-group-component "
      style={{ backgroundImage: `url(${getBannerImage()})` }}
    >
      <Link href={`/event/${event?._id || "#"}`}>
        <div className="absolute inset-0 flex items-end p-4 bg-gradient-to-t from-black/80 to-transparent">
          <div className="flex justify-between w-full">
            <div className="upevent-title">
              {truncateText(event?.title || "Untitled Event", 50)}
            </div>
            <div className="upevent-location">{getLocation()}</div>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default UpcomingEvent
