"use client"

import React from "react"
import locationIcon from "assets/icons/location1.svg"
import dateIcon from "assets/icons/calender1.svg"
import currencyIcon from "assets/icons/currency.svg"
import groupIcon2 from "assets/icons/group.svg"
import profileIcon from "@/assets/profile/profile-pic.png"

import { format, isValid, parseISO } from "date-fns"
import { PiHeartFill } from "react-icons/pi"
import Image from "next/image"
import Link from "next/link"
import { CldImage } from "next-cloudinary"
import { useLikeEvent } from "@/api/react-query/queries"
import { useSelector, useDispatch } from "react-redux"
import { toast } from "sonner"
import { updateLikedEvents } from "@/store/slices/authSlice"
import { RWebShare } from "react-web-share"

const EventCard = ({ event }) => {
  const user = useSelector((state) => state.auth.user)
  const dispatch = useDispatch()
  const likeMutation = useLikeEvent()

  console.log(event)

  // Safely truncate text by character limit
  const truncateText = (text, charLimit) => {
    if (!text || typeof text !== "string") return ""
    return text.length > charLimit ? text.slice(0, charLimit) + "..." : text
  }

  // Safely format date
  const formatEventDate = (dateString) => {
    try {
      const parsedDate = parseISO(dateString)
      if (!isValid(parsedDate)) {
        return "Date Not Available"
      }
      return format(parsedDate, "EEEE, MMM d, yyyy h:mm a")
    } catch (error) {
      console.error("Date formatting error:", error)
      return "Date Not Available"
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
    if (!event) return "Free"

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
            : "Free"
        }`
      }

      // Fallback for paid events
      return "Paid Event"
    }

    // If not a paid event
    return "Free"
  }

  // Safely get location
  const getLocation = () => {
    if (!event) return "Location Not Available"
    return truncateText(
      event.city || event.location || "Location Not Specified",
      5
    )
  }

  // Safely get banner image
  const getBannerImage = () => {
    return event?.bannerImage || profileIcon
  }

  const isLiked =
    user && user.likedEvent ? user.likedEvent.includes(event._id) : false

  const handleLikeEvent = async () => {
    try {
      const response = await likeMutation.mutateAsync(event._id)
      toast.success(response.message)

      if (isLiked) {
        dispatch(
          updateLikedEvents(user.likedEvent.filter((id) => id !== event._id))
        )
      } else {
        dispatch(updateLikedEvents([...user.likedEvent, event._id]))
      }
    } catch (error) {
      console.error("Error liking event:", error)
      toast.error(
        error.response.data.message ||
          "Failed to like the event. Please try again."
      )
    }
  }

  return (
    <div
      className={`group-component bg-white rounded-lg shadow-md overflow-hidden`}
    >
      <Link href={`/event/${event?._id || "#"}`}>
        <CldImage
          className="w-full h-48 object-cover"
          width="1080"
          height="1080"
          src={getBannerImage()}
          alt={event?.title || "Event Image"}
        />
        <div className="px-4 font-semibold font-sans">
          <div className="event-title">
            {truncateText(event?.title || "Untitled Event", 25)}
          </div>
          <div className="event-description">
            {truncateText(event?.description || "No description available", 27)}
          </div>
          <div className="event-info flex justify-between mt-2">
            <div className="event-location flex items-center">
              <Image
                src={imagesData.locationIcon}
                alt="Location Icon"
                className="mr-1"
              />
              <span>{getLocation()}</span>
            </div>
            <div className="event-date flex items-center">
              <Image
                src={imagesData.dateIcon}
                alt="Calendar Icon"
                className="mr-1"
              />
              <span>
                {event?.eventStartDate
                  ? formatEventDate(event.eventStartDate)
                  : "Date Not Available"}
              </span>
            </div>
          </div>
        </div>
      </Link>
      <div className="event-bottom px-4 pt-2 flex justify-between items-center ">
        <div className="event-price flex items-center font-bold">
          <Image
            src={imagesData.currencyIcon}
            alt="Currency Icon"
            className="mr-1"
          />
          <span>{getEventPrice()}</span>
        </div>
        <div className="event-group-icons flex items-center space-x-2">
          <div
            className="cursor-pointer transition-transform duration-300 hover:scale-110 rounded-full"
            onClick={handleLikeEvent}
          >
            <PiHeartFill
              className={`${isLiked ? "text-red-500" : "text-gray-500"} ${
                likeMutation.isLoading ? "animate-pulse" : ""
              }`}
              size={35}
            />
          </div>

          <RWebShare
            data={{
              text: `🎉 Discover an Exciting Event! 🎉\n\n
📝 **Title:** ${event?.title || "Untitled Event"}\n
📅 **Date & Time:** ${
                event?.eventStartDate
                  ? formatEventDate(event.eventStartDate)
                  : "Date Not Available"
              }\n
📄 **Description:** ${event?.description || "No description available"}\n
🌍 **Location:** ${getLocation()}\n
💰 **Price:** ${getEventPrice()}\n\n
🌐 Learn more and join us here:\n
🚀 **Want to organize your own event?**\n
👉 Visit [EventDTL](https://event-dtl.vercel.app/organiser/apply) to get started!`,
              url: `/event/${event?._id || ""}`,
              title: `🎉 ${event?.title || "EventDTL"} 🎉`,
            }}
          >
            <Image
              src={groupIcon2}
              alt="Share Event"
              className="cursor-pointer transition-transform duration-300 hover:scale-110"
            />
          </RWebShare>
        </div>
      </div>
    </div>
  )
}

export default EventCard
