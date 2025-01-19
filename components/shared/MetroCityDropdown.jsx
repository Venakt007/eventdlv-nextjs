"use client"
import {
  fetchLocationByCoords,
  setLocation,
} from "@/store/slices/locationSlice"
import React, { useState, useEffect, useRef } from "react"
import {
  HiOutlineLocationMarker,
  HiOutlineChevronDown,
  HiOutlineAdjustments,
} from "react-icons/hi"
import { useDispatch, useSelector } from "react-redux"
import Settingicon from "../../assets/buttons/setting.svg"
import Image from "next/image"

const cities = [
  "Mumbai",
  "Delhi",
  "Bangalore",
  "Hyderabad",
  "Ahmedabad",
  "Chennai",
  "Kolkata",
  "Pune",
  "Jaipur",
  "Surat",
]

const MetroCityDropdown = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [filteredCities, setFilteredCities] = useState(cities)
  const locationFromState = useSelector((state) => state.location.location)
  const dispatch = useDispatch()
  const dropdownRef = useRef(null)

  const handleCitySelect = (city) => {
    dispatch(setLocation(city))
    setDropdownOpen(false)
  }

  const handleInputChange = (e) => {
    const query = e.target.value.toLowerCase()
    setFilteredCities(
      cities.filter((city) => city.toLowerCase().includes(query))
    )
    setDropdownOpen(true)
  }

  const handleLocationClick = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          dispatch(fetchLocationByCoords({ lat: latitude, lon: longitude }))
        },
        (error) => {
          console.error("Error fetching location:", error)
          alert("Unable to fetch location. Please check your permissions.")
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      )
    } else {
      alert("Geolocation is not supported by your browser.")
    }
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  return (
    <div className="hero-location-section" ref={dropdownRef}>
      <HiOutlineLocationMarker
        className="hero-location-icon"
        onClick={handleLocationClick}
      />
      <input
        className="hero-input2"
        type="text"
        placeholder={locationFromState || "Location"}
        onFocus={() => setDropdownOpen(true)}
        onChange={handleInputChange}
      />
      <HiOutlineChevronDown
        className="hero-dropdown-icon"
        onClick={() => setDropdownOpen(!dropdownOpen)}
      />
      {dropdownOpen && filteredCities.length > 0 && (
        <div className="dropdown-list custom-scrollbar">
          {filteredCities.map((city) => (
            <div
              key={city}
              className="dropdown-item"
              onClick={() => handleCitySelect(city)}
            >
              {city}
            </div>
          ))}
        </div>
      )}
      <div className="settings-button">
        <Image src={Settingicon} alt="Setting" />
      </div>
    </div>
  )
}

export default MetroCityDropdown
