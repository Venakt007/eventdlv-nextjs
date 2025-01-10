"use client"
import React, { useState } from "react"
import { useSelector } from "react-redux"
import { IoSearch } from "react-icons/io5"
import { FaLongArrowAltRight, FaBell } from "react-icons/fa"
import { MdGroups } from "react-icons/md"
import backgroundImage from "assets/bg-images/cover1.png"
import hostImage from "assets/illustrations/pablo-stanley.svg"
import Image from "next/image"

import Link from "next/link"
import { format } from "date-fns"
import MetroCityDropdown from "@/components/shared/MetroCityDropdown"
import { useSearchEvents } from "@/api/react-query/queries"
import { CldImage } from "next-cloudinary"

export const Hero = () => {
  const user = useSelector((state) => state.auth.user)

  const [searchTitle, setSearchTitle] = useState("")

  const searchByTitle = {
    title: searchTitle,
  }

  const {
    data: eventData,
    isLoading: isLoading,
    error: isError,
  } = useSearchEvents(searchByTitle)

  const handleSearchChange = (e) => {
    setSearchTitle(e.target.value)
  }

  const backgroundImageStyle = {
    backgroundImage: `url('${backgroundImage.src}')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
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
  return (
    <div className="common-container">
      <div className="hero-top">
        <div className="hero-greeting-section ">
          <h1 className="hero-greeting-title " style={{ margin: "0" }}>
            HELLO.....
          </h1>
          {user ? (
            <h1
              className="hero-greeting-title"
              style={{ color: "#8DBAB5", margin: "0" }}
            >
              {user.fullName}
            </h1>
          ) : (
            <h1
              className="hero-greeting-title"
              style={{ color: "#8DBAB5", margin: "0" }}
            >
              Guest
            </h1>
          )}
        </div>

        <div className="hero-right-section">
          <div className="hero-search-bar">
            <div className="hero-search-section">
              <IoSearch className="hero-search-icon" />
              <input
                className="hero-input"
                type="text"
                placeholder="Search For events"
                value={searchTitle}
                onChange={handleSearchChange}
              />
            </div>
            <div className="hero-divider"></div>
            <div className="hero-location-section">
              <span className="hero-location-icon">
                {/* Replace with your location icon */}
              </span>
              <MetroCityDropdown />
              <span className="hero-dropdown-icon">
                {/* Replace with your dropdown icon */}
              </span>
            </div>
          </div>

          {/* Display search results */}
          {isLoading && <p>Loading events...</p>}
          {isError && <p>Error fetching events.</p>}
          {eventData && eventData.data.events.length > 0 && (
            <div className="relative">
              <div
                className="absolute mt-2 w-full bg-white shadow-lg rounded-lg z-50 font-sans custom-scrollbar"
                style={{ maxHeight: "300px", overflowY: "scroll" }}
              >
                {eventData.data.events.map((event) => (
                  <Link
                    key={event._id}
                    href={`/event/${event._id}`}
                    className="block text-inherit"
                  >
                    <div className="flex items-center bg-gray-100 p-3 rounded-lg hover:bg-[#E7EFEE] transition-colors duration-300 cursor-pointer">
                      <CldImage
                        className="w-12 h-12 rounded-full object-cover"
                        width="1080"
                        height="1080"
                        src={event.bannerImage}
                        alt={event.title}
                      />
                      <div className="ml-4">
                        <h3 className="text-lg font-semibold">{event.title}</h3>
                        {/* <div className='text-xs text-gray-400'>
                          <span>Dignitary: </span>
                          <span className='font-medium'>
                            {event.dignitaryName}
                          </span>
                        </div> */}
                        <p className="text-sm text-gray-500">
                          {formatSafeDate(event.eventStartDate)}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <p className="hero-para">
            Create and book events, both online and offline.
            <br />
            Share, join, or host virtual events effortlessly.
          </p>
        </div>
      </div>

      <div className="hero-container" style={backgroundImageStyle}>
        <div className="hero-top-notch">NEW!!!</div>
        <div className="hero-event-card">
          <h2 className="hero-event-title">GLOBAL STARTUPS CLUB NETWORKING</h2>
          <p className="hero-event-date">SATURDAY, AUGUST 17</p>

          <div className="hero-host-info">
            <Image src={hostImage} alt="Picture of the Host" />
            <div className="hero-host-details">
              <p className="hero-host-name">DEVA STANLEY</p>
              <p className="hero-host-title">Entrepreneur</p>
            </div>
            <div className="hero-arrow">
              <FaLongArrowAltRight />
            </div>
          </div>
        </div>
        <div className="hero-startup-buttons ">
          <button className="hero-startup-btn">
            <FaBell className="hero-startup-icon" />
            Remind Me
          </button>
          <button className="hero-startup-btn">
            <MdGroups className="hero-startup-icon" />
            <span style={{ color: "#FB554C" }}>32</span>/120 participants
          </button>
        </div>
      </div>
    </div>
  )
}
