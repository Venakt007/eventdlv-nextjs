"use client"
import React, { useState } from "react"
import { useFormContext } from "react-hook-form"
import { City } from "country-state-city"

export default function Step3Location() {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext()
  const isOffline = watch("isOffline")

  const [citySuggestions, setCitySuggestions] = useState([])
  const [latitude, setLatitude] = useState(null)
  const [longitude, setLongitude] = useState(null)
  const [IframeSrc, setIframe] = useState(null)

  const handleCitySearch = (query) => {
    if (!query.trim()) {
      setCitySuggestions([])
      return
    }

    try {
      const indianCities = City.getCitiesOfCountry("IN")
      const filteredCities = indianCities
        .filter((city) => city.name.toLowerCase().includes(query.toLowerCase()))
        .slice(0, 5)
      setCitySuggestions(filteredCities)
    } catch (error) {
      console.error("Error fetching city suggestions:", error)
    }
  }

  const handleCitySelect = (city) => {
    setValue("city", city.name)
    setCitySuggestions([])
  }
  const handleMapLocationChange = (e) => {
    const mapLocation = e.target.value
    const srcMatch = mapLocation.match(/src="([^"]+)"/)

    if (srcMatch) {
      const src = srcMatch[1]
      setIframe(src)
      setValue("mapLocation", src)

      console.log("Extracted src:", src)

      const regex = /@(-?\d+\.\d+),(-?\d+\.\d+)/
      const match = src.match(regex)

      if (match) {
        setLatitude(match[1])
        setLongitude(match[2])
        console.log("Latitude:", match[1], "Longitude:", match[2])
      }
    } else {
      console.error("Invalid iframe input: Could not extract src")
      setIframe(null)
      setLatitude(null)
      setLongitude(null)
    }
  }

  return (
    <div className="space-y-4">
      {isOffline ? (
        <>
          {/* Venue Name */}
          <div>
            <label htmlFor="eventVenue.name" className="block font-medium">
              Venue Name *
            </label>
            <input
              id="eventVenue.name"
              {...register("eventVenue.name")}
              className="w-full border border-gray-300 p-2 rounded"
            />
            {errors.eventVenue?.name && (
              <p className="text-red-500 text-sm">
                {errors.eventVenue.name.message}
              </p>
            )}
          </div>

          {/* Street Line 1 */}
          <div>
            <label
              htmlFor="eventVenue.streetLine1"
              className="block font-medium"
            >
              Street Address Line 1 *
            </label>
            <input
              id="eventVenue.streetLine1"
              {...register("eventVenue.streetLine1")}
              className="w-full border border-gray-300 p-2 rounded"
            />
            {errors.eventVenue?.streetLine1 && (
              <p className="text-red-500 text-sm">
                {errors.eventVenue.streetLine1.message}
              </p>
            )}
          </div>

          {/* Street Line 2 */}
          <div>
            <label
              htmlFor="eventVenue.streetLine2"
              className="block font-medium"
            >
              Street Address Line 2
            </label>
            <input
              id="eventVenue.streetLine2"
              {...register("eventVenue.streetLine2")}
              className="w-full border border-gray-300 p-2 rounded"
            />
            {errors.eventVenue?.streetLine2 && (
              <p className="text-red-500 text-sm">
                {errors.eventVenue.streetLine2.message}
              </p>
            )}
          </div>

          {/* City */}
          <div>
            <label htmlFor="city" className="block font-medium">
              City *
            </label>
            <input
              id="city"
              {...register("city", {
                onChange: (e) => {
                  handleCitySearch(e.target.value)
                },
              })}
              className="w-full border border-gray-300 p-2 rounded"
              placeholder="Enter city name"
            />
            {citySuggestions.length > 0 && (
              <ul className="border border-gray-300 bg-white rounded shadow-md mt-2 max-h-40 overflow-y-auto">
                {citySuggestions.map((city, index) => (
                  <li
                    key={index}
                    className="p-2 cursor-pointer hover:bg-gray-100"
                    onClick={() => handleCitySelect(city)}
                  >
                    {city.name}
                  </li>
                ))}
              </ul>
            )}
            {errors.city && (
              <p className="text-red-500 text-sm">{errors.city.message}</p>
            )}
          </div>

          {/* Map Location */}
          <div>
            <label htmlFor="mapLocation" className="block font-medium">
              Map Location Link *
            </label>
            <input
              id="mapLocation"
              {...register("mapLocation", {
                onChange: (e) => {
                  handleMapLocationChange(e)
                },
              })}
              className="w-full border border-gray-300 p-2 rounded"
              placeholder="Enter Google Maps iframe link"
            />
            {errors.mapLocation && (
              <p className="text-red-500 text-sm">
                {errors.mapLocation.message}
              </p>
            )}
          </div>

          {/* Map Preview */}
          {latitude && longitude ? (
            <div className="mt-4">
              <h3 className="font-medium">Map Preview:</h3>
              <iframe
                width="600"
                height="450"
                src={`https://www.google.com/maps/embed/v1/view?key=YOUR_API_KEY&center=${latitude},${longitude}&zoom=14`}
                allowFullScreen
                title="Map Preview"
              ></iframe>
            </div>
          ) : IframeSrc ? (
            <div className="mt-4">
              <h3 className="font-medium">Map Preview:</h3>
              <div
                className="relative w-full h-0"
                style={{ paddingBottom: "56.25%" }}
              >
                {" "}
                {/* 16:9 Aspect Ratio */}
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={IframeSrc}
                  allowFullScreen
                  title="Map Preview"
                ></iframe>
              </div>
            </div>
          ) : null}
        </>
      ) : (
        <div>
          <label htmlFor="eventUrl" className="block font-medium">
            Online Event URL *
          </label>
          <input
            id="eventUrl"
            {...register("eventUrl")}
            placeholder="https://your-event-url.com"
            className="w-full border border-gray-300 p-2 rounded"
          />
          {errors.eventUrl && (
            <p className="text-red-500 text-sm">{errors.eventUrl.message}</p>
          )}
        </div>
      )}
    </div>
  )
}
