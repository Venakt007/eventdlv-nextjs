"use client"
import React, { useEffect, useState } from "react"
import { use } from "react"
import Head from "next/head"
import { useGetEventById } from "@/api/react-query/queries"
import { useRouter } from "next/navigation"
import { format } from "date-fns"
import { toast } from "sonner"
import Link from "next/link"

import {
  FaInstagram,
  FaYoutube,
  FaGlobe,
  FaCheck,
  FaInfoCircle,
} from "react-icons/fa"
import { FiChevronDown, FiChevronUp } from "react-icons/fi"
import locationIcon from "assets/icons/location1.svg"
import dateIcon from "assets/icons/calender1.svg"
import currencyIcon from "assets/icons/currency.svg"
import shareIcon from "assets/icons/share.svg"
import ageIcon from "assets/icons/age.svg"
import languageIcon from "assets/icons/language.svg"
import carryIcon from "assets/icons/carry.svg"
import providingIcon from "assets/icons/providing.svg"
import categoryIcon from "assets/icons/category.svg"
import GoogleMap from "@/components/shared/GoogleMap"
import { getRandomColorClass } from "@/utils/shared"
import { CldImage } from "next-cloudinary"
import Image from "next/image"
import { EventSkeleton } from "@/components/shared/EventSkeleton"
import { FaCopy } from "react-icons/fa"
import { RWebShare } from "react-web-share"

const EventDetails = ({ params }) => {
  const { eventId } = use(params)
  const { data: eventData, isLoading, error } = useGetEventById(eventId)
  const [copyText, setCopyText] = useState("")
  const organiserId = eventData?.organiserId?._id
  const router = useRouter()
  const [isUpcoming, setIsUpcoming] = useState(false)
  const [isAccepted, setIsAccepted] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const wordLimit = 20

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopyText("Copied!")
      setTimeout(() => setCopyText(""), 10000) // Clear message after 10 seconds
    } catch (error) {
      setCopyText("Failed to copy")
    }
  }

  useEffect(() => {
    if (copyText !== "") {
      toast.success(copyText)
      setCopyText("")
    }
  }, [copyText])

  useEffect(() => {
    if (eventData && eventData?.eventStartDate) {
      const eventDate = new Date(eventData?.eventStartDate)
      setIsUpcoming(eventDate > new Date())
      // setIsAccepted(eventData?.dignitaryRequests[0]?.status === 'accepted')
    }
  }, [eventData])

  if (isLoading) {
    return (
      <>
        <EventSkeleton />
      </>
    )
  }

  console.log(eventData)

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-center text-xl mt-10">No events found.</p>
      </div>
    )
  }

  if (!eventData) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-red-600 text-xl">Event Not Found</p>
      </div>
    )
  }

  const {
    title,
    location,
    eventStartDate,
    ticketprice = eventData.priceRange.min,
    description,
    things_to_carry = eventData.itemsToCarry,
    food_arrangements = eventData.arrangementDetails,
    utilities,
    instructions,
    hashtagIds,
    city,
    maplocation,
  } = eventData
  const words = description?.split(" ")

  const toggleExpansion = () => {
    setIsExpanded(!isExpanded)
  }

  const formatSafeDate = (dateString) => {
    try {
      const dateValue = new Date(dateString)

      if (isNaN(dateValue.getTime())) {
        return null
      }

      return format(dateValue, "EEEE, MMM d, yyyy h:mm a")
    } catch (err) {
      console.error("Error formatting date:", err)
      return null
    }
  }

  const handleBooking = () => {
    if (isAccepted) {
      router.push(`/user/booking/${eventData._id}`)
    } else {
      toast.info(`This event's booking is not live.`, {
        description: "Please contact the organiser for further details.",
      })
    }
  }

  return (
    <>
      <Head>
        <title>{eventData.title || "Event Details"}</title>
        <meta
          name="description"
          content={
            (<title>{eventData.title || "Event Details"}</title>).description ||
            "Discover events near you!"
          }
        />
        <meta
          property="og:title"
          content={
            (<title>{eventData.title || "Event Details"}</title>).title ||
            "Event Details"
          }
        />
        <meta
          property="og:description"
          content={
            (<title>{eventData.title || "Event Details"}</title>).description ||
            "Discover events near you!"
          }
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content={`https://eventdtl.in/event/${
            (<title>{eventData.title || "Event Details"}</title>)._id || ""
          }`}
        />
      </Head>

      <div className="p-4 sm:p-6 lg:p-10 bg-white min-h-screen font-sans font-semibold">
        <div className="flex flex-col lg:flex-row bg-white">
          {/* Left Section */}
          <div className="lg:w-3/5 lg:pr-10 mb-1">
            <div className="relative">
              <CldImage
                className="w-full rounded-2xl sm:rounded-3xl"
                width="1080"
                height="1080"
                src={eventData?.bannerImage || profileIcon}
                alt={eventData?.bannerImage || profileIcon}
                style={{ filter: "brightness(0.8)" }} // Black overlay
              />
            </div>
            <h3 className="font-semibold text-gray-800 mt-2 sm:mt-4">About</h3>

            <p className="mt-1 sm:mt-1 text-gray-500">
              {/* Show truncated text if not expanded */}
              {isExpanded
                ? description
                : `${words.slice(0, wordLimit).join(" ")}...`}
            </p>

            {/* Toggle button */}
            {words.length > wordLimit && (
              <button
                onClick={toggleExpansion}
                className="flex items-center mt-2 text-gray-800 hover:no-underline"
              >
                {isExpanded ? (
                  <>
                    <span>Read less</span>
                    <FiChevronUp className="ml-2" />
                  </>
                ) : (
                  <>
                    <span>Read more</span>
                    <FiChevronDown className="ml-2" />
                  </>
                )}
              </button>
            )}

            <div className="flex flex-wrap mt-4">
              {hashtagIds &&
                hashtagIds.length > 0 &&
                hashtagIds.map((hashtag, index) => (
                  <Link key={index} href={`/hashtag/${hashtag._id}`}>
                    <span
                      key={index}
                      className={`mr-2 ${getRandomColorClass()} text-sm lg:text-base font-semibold bg-gray-200 rounded-full px-3 py-1 mt-1`}
                    >
                      #{hashtag.name}
                    </span>
                  </Link>
                ))}
            </div>

            <div className="mt-4 sm:mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Utilities Section */}
              <div className="hidden md:flex flex-col">
                <h3 className="text-sm sm:text-sm flex items-center">
                  <Image
                    src={providingIcon} // Icon for Utilities
                    alt="Utilities Icon"
                    className="mr-2 w-5 h-5"
                  />
                  Utilities
                </h3>
                <ul className="list-none mt-2">
                  {utilities && utilities.length > 0 ? (
                    utilities.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-center text-gray-500 text-sm sm:text-sm"
                      >
                        <FaCheck className="mr-2 w-4 h-4 text-green-500" />
                        <span>{item}</span>
                      </li>
                    ))
                  ) : (
                    <li>No utilities provided.</li>
                  )}
                </ul>
              </div>

              {/* Things to Carry Section */}
              <div className="hidden md:flex flex-col">
                <h3 className="text-sm sm:text-sm flex items-center">
                  <Image
                    src={carryIcon} // Icon for Things to Carry
                    alt="Carry Icon"
                    className="mr-2 w-5 h-5"
                  />
                  Things to Carry
                </h3>
                <ul className="list-none mt-2">
                  {things_to_carry && things_to_carry.length > 0 ? (
                    things_to_carry.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-center text-gray-500 text-sm sm:text-sm"
                      >
                        <FaCheck className="mr-2 w-4 h-4 text-green-500" />
                        <span>{item}</span>
                      </li>
                    ))
                  ) : (
                    <li>No specific items to carry.</li>
                  )}
                </ul>
              </div>

              {/* Food Arrangements Section */}
              <div className="hidden md:flex flex-col">
                <h3 className="text-sm sm:text-sm flex items-center">
                  <Image
                    src={providingIcon} // Icon for Food Arrangements
                    alt="Providing Icon"
                    className="mr-2 w-5 h-5"
                  />
                  Food Arrangements
                </h3>
                <ul className="list-none mt-2">
                  {food_arrangements && food_arrangements.length > 0 ? (
                    food_arrangements.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-center text-gray-500 text-sm sm:text-sm"
                      >
                        <FaCheck className="mr-2 w-4 h-4 text-green-500" />
                        <span>{item}</span>
                      </li>
                    ))
                  ) : (
                    <li>No food arrangements provided.</li>
                  )}
                </ul>
              </div>
            </div>
            <div className="hidden md:flex flex-col">
              <GoogleMap location={eventData.mapLocation} />
            </div>
          </div>

          {/* Right Section */}
          <div className="lg:w-2/5 lg:pl-10">
            {/* Event Details Section */}
            <div className="bg-white border  border-gray-300 p-4 sm:p-6 rounded-lg mb-2 sm:mb-2">
              <h1 className="text-2xl mb-2 sm:text-2xl lg:text-3xl font-normal">
                {title}
              </h1>
              <div className="flex items-center mb-2 sm:mb-2 text-gray-500">
                <Image
                  src={categoryIcon}
                  alt="Category"
                  className="ml-1 mr-2 sm:mr-3 w-5 h-5"
                />
                <h3 className="text-lg sm:text-base">{eventData.category}</h3>
              </div>

              {formatSafeDate(eventStartDate) && (
                <div className="flex items-center mb-2 sm:mb-2 text-gray-500">
                  <Image
                    src={dateIcon}
                    alt="Date and Time"
                    className="ml-2 mr-3 sm:mr-2 w-4 h-4"
                  />
                  <span>{formatSafeDate(eventStartDate)}</span>
                </div>
              )}

              <div className="flex items-center mb-2 sm:mb-2 text-gray-500">
                <Image
                  src={locationIcon}
                  alt="Location"
                  className="ml-1 mr-2 sm:mr-3 w-5 h-5"
                />
                <span>
                  {city}, {location}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  {eventData.isPaid ? (
                    <>
                      <Image
                        src={currencyIcon}
                        alt="Price"
                        className="mr-2 w-6 h-6"
                      />
                      <span className="text-2xl font-normal">
                        {ticketprice}
                      </span>
                    </>
                  ) : (
                    <span className="text-2xl font-normal">Free</span>
                  )}
                </div>
                {isUpcoming ? (
                  <button
                    className="bg-orange-500 text-white p-2 sm:p-3 rounded-lg hover:shadow-2xl"
                    onClick={handleBooking}
                  >
                    Book Now
                  </button>
                ) : (
                  <div className="text-red-500">Event has ended</div>
                )}
              </div>
            </div>

            {(eventData.dignitaryRequests?.[0]?.dignitaryId?._id ||
              eventData?.dignitaryName) && (
              <>
                <h3 className="font-semibold pb-2 text-gray-500">Artist</h3>
                <div className="bg-white border border-gray-300 p-4 sm:p-6 rounded-lg mb-4 sm:mb-6 flex items-center text-gray-500">
                  {eventData.dignitaryRequests?.[0]?.dignitaryId?._id ? (
                    <Link
                      href={`/dignitaryprofile/${eventData.dignitaryRequests?.[0]?.dignitaryId?._id}`}
                      className="cursor-pointer"
                    >
                      <div className="flex items-center space-x-6">
                        <div>
                          <Image
                            src={
                              eventData.dignitaryRequests?.[0]?.dignitaryId
                                ?.imageurl || profileIcon
                            }
                            alt="Profile Picture"
                            className="w-16 h-16 rounded-full object-cover border-2 border-gray-300"
                          />
                        </div>

                        {/* Name and Profession */}
                        <div>
                          <div>
                            <span className="text-lg font-semibold text-gray-800">
                              {
                                eventData.dignitaryRequests?.[0]?.dignitaryId
                                  ?.name
                              }
                            </span>
                          </div>
                          <div>
                            <span className="text-sm text-gray-400 font-semibold">
                              {
                                eventData.dignitaryRequests?.[0]?.dignitaryId
                                  ?.profession
                              }
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ) : (
                    <div>
                      <span className="text-lg font-semibold text-gray-800">
                        {eventData?.dignitaryName}
                      </span>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* Share Section */}
            <div className="bg-white border border-gray-300 p-4 sm:p-6 rounded-lg mb-4 sm:mb-6 flex items-center text-gray-500">
              <Image
                src={shareIcon}
                alt="Share"
                className="mr-2 sm:mr-4 w-6 h-6"
              />

              <span
                className="cursor-pointer"
                onClick={() => handleCopy(window.location.href)}
              >
                Copy to Clipboard
              </span>

              <div className="flex items-center ml-auto">
                <RWebShare
                  data={{
                    text: `🎉 Discover an Exciting Event! 🎉\n\n
📝 **Title:** ${eventData?.title || "Untitled Event"}\n
📅 **Date & Time:** ${
                      eventData?.eventStartDate
                        ? formatSafeDate(eventStartDate)
                        : "Date Not Available"
                    }\n
📄 **Description:** ${eventData?.description || "No description available"}\n
🌍 **Location:** ${location}\n
💰 **Price:** ${ticketprice}\n
🚀 **organize your own event**\n
👉 Visit [EventDTL](https://event-dtl.vercel.app/organiser/apply)\n\n`,
                    url: window.location.href,
                    title: `🎉 ${eventData?.title || "EventDTL"} 🎉`,
                  }}
                >
                  <button>Share 🔗</button>
                </RWebShare>
              </div>
            </div>

            {/* Age and Language Section */}
            <div className="bg-white border border-gray-300 p-4 sm:p-6 rounded-lg mb-4 sm:mb-2 text-gray-500">
              <div className="flex items-center mb-2 sm:mb-4">
                <Image
                  src={ageIcon}
                  alt="Age"
                  className="mr-2 sm:mr-4 w-6 h-6"
                />
                <span>Guide for Age 18+</span>
              </div>
              <div className="flex items-center">
                <Image
                  src={languageIcon}
                  alt="Language"
                  className="mr-2 sm:mr-4 w-6 h-6"
                />
                <span>Language: {eventData.language}</span>
              </div>
            </div>
            <h3 className="font-semibold pb-2 text-gray-500">Organized By</h3>

            {/* Organized By Section */}
            <Link href={`/organiser/${organiserId}`} className="cursor-pointer">
              <div className="bg-white border border-gray-300 p-2 sm:p-4 rounded-lg flex items-center mb-4 sm:mb-6">
                <CldImage
                  className="mr-3 sm:mr-4 rounded-full w-14 h-14 sm:w-16 sm:h-16"
                  width="1080"
                  height="1080"
                  src={eventData?.organiserId.organiserLogo}
                  alt={eventData?.organiserId.organiserLogo}
                  style={{ filter: "brightness(0.8)" }} // Black overlay
                />

                <div className="flex-1">
                  <h3 className="font-normal text-lg sm:text-xl">
                    {eventData?.organiserId.fullName}
                  </h3>
                </div>
                {eventData?.organiserId?.socialLinks?.length > 0 && (
                  <div className="flex space-x-3">
                    {eventData?.organizerId?.socialLinks.instagram && (
                      <a
                        href={`https://www.instagram.com/${eventData?.organizerId.socialLinks.instagram}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-pink-500"
                      >
                        <FaInstagram size={24} />
                      </a>
                    )}

                    {eventData?.organizerId.socialLinks.youtube && (
                      <a
                        href={`https://www.youtube.com/${eventData?.organizerId.socialLinks.youtube}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-red-600"
                      >
                        <FaYoutube size={24} />
                      </a>
                    )}

                    {eventData?.organizerId.socialLinks.website && (
                      <a
                        href={`https://${eventData?.organizerId.socialLinks.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-orange-500"
                      >
                        <FaGlobe size={24} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </Link>
            <div className="bg-white border border-gray-300 rounded-lg p-4 mt-4 sm:mt-6">
              <h3 className="text-sm sm:text-base flex items-center font-semibold">
                <FaInfoCircle className="mr-2 w-5 h-5 text-blue-500" />
                Instructions
              </h3>
              <p className="mt-2 sm:mt-2 text-gray-500 text-sm sm:text-base">
                {instructions}
              </p>
            </div>

            <div className="bg-white border border-gray-300 rounded-lg p-4 mt-4 sm:mt-6 grid-cols-1 md:grid-cols-3 gap-4 block md:hidden">
              {/* Utilities Section */}
              <div className="flex flex-col py-2">
                <h3 className="text-sm sm:text-sm flex items-center">
                  <Image
                    src={providingIcon} // Icon for Utilities
                    alt="Utilities Icon"
                    className="mr-2 w-5 h-5 ml-1"
                  />
                  Utilities
                </h3>
                <ul className="list-none mt-2">
                  {utilities && utilities.length > 0 ? (
                    utilities.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-center text-gray-500 text-sm sm:text-sm"
                      >
                        <FaCheck className=" mr-2 w-4 h-4  text-green-500" />
                        <span>{item}</span>
                      </li>
                    ))
                  ) : (
                    <li>No utilities provided.</li>
                  )}
                </ul>
              </div>

              {/* Things to Carry Section */}
              <div className="flex flex-col py-2">
                <h3 className="text-sm sm:text-sm flex items-center">
                  <Image
                    src={carryIcon} // Icon for Things to Carry
                    alt="Carry Icon"
                    className=" w-6 h-6"
                  />
                  Things to Carry
                </h3>
                <ul className="list-none mt-2">
                  {things_to_carry && things_to_carry.length > 0 ? (
                    things_to_carry.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-center text-gray-500 text-sm sm:text-sm"
                      >
                        <FaCheck className="mr-2 w-4 h-4 text-green-500" />
                        <span>{item}</span>
                      </li>
                    ))
                  ) : (
                    <li>No specific items to carry.</li>
                  )}
                </ul>
              </div>

              {/* Food Arrangements Section */}
              <div className="flex flex-col py-2">
                <h3 className="text-sm sm:text-sm flex items-center">
                  <Image
                    src={providingIcon} // Icon for Food Arrangements
                    alt="Providing Icon"
                    className="mr-2 w-5 h-5 ml-1"
                  />
                  Food Arrangements
                </h3>
                <ul className="list-none mt-2">
                  {food_arrangements && food_arrangements.length > 0 ? (
                    food_arrangements.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-center text-gray-500 text-sm sm:text-sm"
                      >
                        <FaCheck className="mr-2 w-4 h-4 text-green-500" />
                        <span>{item}</span>
                      </li>
                    ))
                  ) : (
                    <li>No food arrangements provided.</li>
                  )}
                </ul>
              </div>
              <GoogleMap location={eventData.mapLocation} />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default EventDetails
